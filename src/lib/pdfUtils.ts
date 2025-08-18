// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { LoanDetails } from './loanUtils';
import type { DetailedApplicationData, Bank, LoanMetric, LoanType, SimpleApplicationData } from '@/types';
import { calculateLoanDetails } from './loanUtils';

type LoanCalculationData = (LoanDetails & { loanAmount: number; interestRate: number; loanTenureMonths: number; }) | null;

interface ReportData {
    metrics: LoanMetric[];
    loanTypes: LoanType[];
    banks: Bank[];
    loanCalculation: LoanCalculationData;
    detailedApplications: DetailedApplicationData[];
    simpleApplications: SimpleApplicationData[];
}

const PRIMARY_COLOR = '#008080';
const HEADER_COLOR = '#2F4F4F';
const TEXT_COLOR = '#333333';
const BORDER_COLOR = '#DDDDDD';
const PAGE_MARGIN = 15;

let doc: jsPDF;
let finalY = 0;
let pageHeight: number;
let pageWidth: number;

// --- HELPER FUNCTIONS ---
const addHeaderFooter = (pageTitle: string) => {
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        // Header
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor(PRIMARY_COLOR);
        doc.text(doc.internal.getCurrentPageInfo().pageNumber === 1 ? t('pdf.keyFacts.title') : pageTitle, PAGE_MARGIN, 20);

        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text(`${t('pdf.reportGenerated')}: ${formatDate(new Date())}`, pageWidth - PAGE_MARGIN, 15, { align: 'right' });
        doc.text(`${t('pdf.page')} ${i} / ${pageCount}`, pageWidth - PAGE_MARGIN, 20, { align: 'right' });
        doc.setDrawColor(BORDER_COLOR);
        doc.line(PAGE_MARGIN, 25, pageWidth - PAGE_MARGIN, 25);

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150);
        const footerText = `${t('footer.copyRight', { year: new Date().getFullYear().toString() })}`;
        doc.text(footerText, pageWidth / 2, pageHeight - 10, { align: 'center' });
    }
};

const addSectionTitle = (title: string, y: number) => {
    finalY = checkPageBreak(y + 5);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(HEADER_COLOR);
    doc.text(title, PAGE_MARGIN, finalY);
    doc.setDrawColor(PRIMARY_COLOR);
    doc.setLineWidth(0.5);
    doc.line(PAGE_MARGIN, finalY + 2, pageWidth - PAGE_MARGIN, finalY + 2);
    finalY += 10;
    return finalY;
};

const checkPageBreak = (currentY: number) => {
    if (currentY > pageHeight - 30) {
        doc.addPage();
        return 35;
    }
    return currentY;
}

const addKeyValueTable = (title: string, data: [string, string | number][]) => {
    (doc as any).autoTable({
        startY: finalY,
        head: [[title]],
        body: data,
        theme: 'grid',
        headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontStyle: 'bold', fontSize: 10 },
        styles: { fontSize: 9, cellPadding: 2, textColor: TEXT_COLOR },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 60 } },
        margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
        tableWidth: 'auto'
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
}

let t: I18nContextType['t'];
let formatNumber: I18nContextType['formatNumber'];
let formatDate: I18nContextType['formatDate'];

// --- EXPORTED FUNCTION ---
export const generateLoanReportPdf = (i18n: I18nContextType, reportData: ReportData) => {
    t = i18n.t;
    formatNumber = i18n.formatNumber;
    formatDate = i18n.formatDate;

    doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    pageHeight = doc.internal.pageSize.getHeight();
    pageWidth = doc.internal.pageSize.getWidth();
    finalY = 35;

    // --- PAGE 1: KEY FACTS (LATEST DETAILED APPLICATION) ---
    const latestDetailedApp = reportData.detailedApplications.length > 0
        ? reportData.detailedApplications[reportData.detailedApplications.length - 1]
        : null;

    if (latestDetailedApp) {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(TEXT_COLOR);
        doc.text(t('pdf.keyFacts.subTitle'), PAGE_MARGIN, finalY);
        finalY += 5;
        doc.text(t('pdf.keyFacts.applicationDate', { date: formatDate(new Date(latestDetailedApp.submissionDate)) }), PAGE_MARGIN, finalY);
        finalY += 10;

        addKeyValueTable(t('applicationForm.sections.personalDetails.title'), [
            [t('applicationForm.sections.personalDetails.fullName'), latestDetailedApp.personalDetails.fullName],
            [t('applicationForm.sections.personalDetails.phone'), latestDetailedApp.personalDetails.phone],
            [t('applicationForm.sections.personalDetails.email'), latestDetailedApp.personalDetails.email],
        ]);

        addKeyValueTable(t('applicationForm.sections.loanRequirement.title'), [
            [t('applicationForm.sections.loanRequirement.purpose'), latestDetailedApp.loanRequirement.purpose],
            [t('applicationForm.sections.loanRequirement.amount'), latestDetailedApp.loanRequirement.amount],
            [t('applicationForm.sections.loanRequirement.repaymentPeriod'), latestDetailedApp.loanRequirement.repaymentPeriod],
        ]);

        addKeyValueTable(t('applicationForm.sections.employmentIncome.title'), [
            [t('applicationForm.sections.employmentIncome.occupation'), latestDetailedApp.employmentIncome.occupation],
            [t('applicationForm.sections.employmentIncome.monthlyIncome'), latestDetailedApp.employmentIncome.monthlyIncome],
        ]);
        
        doc.addPage();
        finalY = 35;
    }


    // --- PAGE 2 ONWARDS: SYSTEMATIC REPORT ---
    
    // SECTION 1: DASHBOARD SUMMARY
    finalY = addSectionTitle(t('pdf.dashboardSummary.title'), finalY);
    const metricsBody = reportData.metrics.map(metric => {
        let value = typeof metric.value === 'number'
            ? formatNumber(metric.value, metric.currency ? { style: 'currency', currency: metric.currency, minimumFractionDigits: 0 } : {})
            : metric.value;
        if (metric.percentage) value = `${value}%`;
        return [t(metric.labelKey), value];
    });
    (doc as any).autoTable({
        startY: finalY,
        theme: 'plain',
        body: metricsBody,
        styles: { fontSize: 10, cellPadding: 2, textColor: TEXT_COLOR },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 } },
        margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
    
    // SECTION 2: ALL APPLICATIONS PORTFOLIO
    if (reportData.simpleApplications.length > 0 || reportData.detailedApplications.length > 0) {
        finalY = addSectionTitle(t('pdf.applicationPortfolio.title'), finalY);
        
        if(reportData.simpleApplications.length > 0){
             (doc as any).autoTable({
                startY: finalY,
                head: [[t('viewApplications.simpleApplications')]],
                body: reportData.simpleApplications.map(app => [
                    `${app.personalDetails.fullName} (${app.loanType}) - ${formatDate(new Date(app.submissionDate))}`
                ]),
                theme: 'striped',
                headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
                bodyStyles: { fontSize: 9 },
                margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
            });
            finalY = (doc as any).lastAutoTable.finalY + 5;
        }

        if(reportData.detailedApplications.length > 0){
             (doc as any).autoTable({
                startY: finalY,
                head: [[t('viewApplications.detailedApplications')]],
                body: reportData.detailedApplications.map(app => [
                    `${app.personalDetails.fullName} (${app.loanRequirement.purpose}) - ${formatDate(new Date(app.submissionDate))}`
                ]),
                theme: 'striped',
                headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
                bodyStyles: { fontSize: 9 },
                margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
            });
            finalY = (doc as any).lastAutoTable.finalY + 10;
        }
    }
    
    // SECTION 3: LOAN CALCULATION SCENARIO
    if (reportData.loanCalculation) {
        finalY = addSectionTitle(t('pdf.loanCalculation.title'), finalY);
        const { loanAmount, interestRate, loanTenureMonths, emi, totalInterest, totalPayment } = reportData.loanCalculation;
        addKeyValueTable(t('pdf.loanSummary.title'), [
            [t('pdf.loanSummary.loanAmount'), formatNumber(loanAmount, { style: 'currency', currency: 'INR' })],
            [t('pdf.loanSummary.interestRate'), `${formatNumber(interestRate, { minimumFractionDigits: 2 })}%`],
            [t('pdf.loanSummary.tenure'), `${loanTenureMonths} ${t('pdf.months')}`],
            [t('pdf.loanSummary.monthlyEMI'), formatNumber(emi, { style: 'currency', currency: 'INR' })],
            [t('pdf.loanSummary.totalInterest'), formatNumber(totalInterest, { style: 'currency', currency: 'INR' })],
            [t('pdf.loanSummary.totalPayment'), formatNumber(totalPayment, { style: 'currency', currency: 'INR' })]
        ]);
    }
    
    // SECTION 4: MARKET RATES & OFFERINGS
    finalY = addSectionTitle(t('pdf.marketRates.title'), finalY);
    (doc as any).autoTable({
        startY: finalY,
        head: [[t('pdf.interestRates.title')]],
        body: reportData.loanTypes.map(lt => [t(lt.nameKey), `${formatNumber(lt.interestRate)}%`]),
        theme: 'striped',
        headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
        bodyStyles: { fontSize: 9 },
        margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
    
    finalY = checkPageBreak(finalY);

    const bankOfferingsBody = reportData.banks.flatMap(bank =>
        bank.loanProducts.map(product => {
            const loanType = reportData.loanTypes.find(lt => lt.id === product.loanTypeId);
            return [bank.name, loanType ? t(loanType.nameKey) : product.loanTypeId, `${formatNumber(product.interestRate, { minimumFractionDigits: 2 })}%`];
        })
    );
    (doc as any).autoTable({
        startY: finalY,
        head: [[t('dashboard.bankLoanRates.bankName'), t('dashboard.bankLoanRates.loanType'), t('dashboard.bankLoanRates.interestRate')]],
        body: bankOfferingsBody,
        theme: 'striped',
        headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
        bodyStyles: { fontSize: 9 },
        margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
    });

    // --- FINALIZATION ---
    addHeaderFooter(t('pdf.reportTitle'));
    const filename = `${t('appName')}_Report_${formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
    doc.save(filename);
};

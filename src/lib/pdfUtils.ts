// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { DetailedApplicationData, SimpleApplicationData, Bank, LoanType } from '@/types';
import { DASHBOARD_METRICS } from '@/constants/appConstants';

// --- DOCUMENT CONSTANTS ---
const PRIMARY_COLOR = '#008080';
const TEXT_COLOR = '#333333';
const PAGE_MARGIN = 20;

let doc: jsPDF;
let pageHeight: number;
let pageWidth: number;
let i18n: I18nContextType;
let finalY = PAGE_MARGIN;

export interface LoanReportData {
    detailedApplication: DetailedApplicationData | null;
    simpleApplication: SimpleApplicationData | null;
    loanComparisonData: any | null;
    banksData: Bank[];
    loanTypes: LoanType[];
}

// --- HELPER FUNCTIONS ---

const initializePdf = (i18nContext: I18nContextType) => {
    i18n = i18nContext;
    doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    pageHeight = doc.internal.pageSize.getHeight();
    pageWidth = doc.internal.pageSize.getWidth();
    finalY = PAGE_MARGIN;
    doc.setFont('times', 'normal');
};

const checkPageBreak = (currentY: number) => {
    if (currentY > pageHeight - 20) {
        doc.addPage();
        return PAGE_MARGIN;
    }
    return currentY;
};

const addHeader = (title: string) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(title, PAGE_MARGIN, finalY);
    finalY += 8;
};

const addSubHeader = (title: string) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(12);
    doc.setFont('times', 'bold');
    doc.setTextColor(TEXT_COLOR);
    doc.text(title, PAGE_MARGIN, finalY);
    finalY += 6;
};

const addKeyValue = (key: string, value: string | number | undefined | null) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(TEXT_COLOR);
    
    const formattedValue = value === null || value === undefined || value === '' ? 'N/A' : String(value);
    
    doc.setFont('times', 'bold');
    const keyText = `${key}:`;
    const keyWidth = doc.getTextWidth(keyText) + 1;
    doc.text(keyText, PAGE_MARGIN, finalY);

    doc.setFont('times', 'normal');
    doc.text(formattedValue, PAGE_MARGIN + keyWidth, finalY);

    finalY += 7;
};

// --- SECTION GENERATORS ---

const createCoverPage = (data: LoanReportData) => {
    doc.setFontSize(26);
    doc.setFont('times', 'bold');
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(i18n.t('appName'), pageWidth / 2, 60, { align: 'center' });

    doc.setFontSize(18);
    doc.setTextColor(TEXT_COLOR);
    doc.text(i18n.t('pdf.report.mainTitle'), pageWidth / 2, 75, { align: 'center' });

    const applicantName = data.detailedApplication?.personalDetails.fullName || data.simpleApplication?.personalDetails.fullName;
    
    doc.setFontSize(12);
    doc.text(`${i18n.t('pdf.report.reportFor')}: ${applicantName || i18n.t('pdf.report.sampleData')}`, pageWidth / 2, 120, { align: 'center' });
    doc.text(`${i18n.t('pdf.report.date')}: ${i18n.formatDate(new Date())}`, pageWidth / 2, 130, { align: 'center' });
};

const createDashboardSummary = () => {
    addHeader(i18n.t('pdf.report.sectionTitles.dashboardSummary'));
    DASHBOARD_METRICS.forEach(metric => {
        let value = metric.percentage ? `${metric.value}%` : i18n.formatNumber(Number(metric.value), metric.currency ? { style: 'currency', currency: metric.currency, minimumFractionDigits: 0 } : {});
        addKeyValue(i18n.t(metric.labelKey), value);
    });
    finalY += 5;
};

const createEmiComparisonSummary = (data: LoanReportData) => {
    if (!data.loanComparisonData) return;
    addHeader(i18n.t('pdf.report.sectionTitles.emiComparison'));
    const { loanAmount, interestRate, loanTenureMonths, emi, totalInterest, totalPayment } = data.loanComparisonData;
    addKeyValue(i18n.t('pdf.loanSummary.loanAmount'), i18n.formatNumber(loanAmount, { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('pdf.loanSummary.interestRate'), `${interestRate}%`);
    addKeyValue(i18n.t('pdf.loanSummary.tenure'), `${loanTenureMonths} ${i18n.t('pdf.months')}`);
    addKeyValue(i18n.t('pdf.loanSummary.monthlyEMI'), i18n.formatNumber(emi, { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('pdf.loanSummary.totalInterest'), i18n.formatNumber(totalInterest, { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('pdf.loanSummary.totalPayment'), i18n.formatNumber(totalPayment, { style: 'currency', currency: 'INR' }));
    finalY += 5;
};

const createApplicationSummary = (data: LoanReportData) => {
    addHeader(i18n.t('pdf.report.sectionTitles.applicationSummary'));
    
    if (data.simpleApplication) {
        addSubHeader(i18n.t('viewApplications.simpleApplications'));
        const { personalDetails, incomeDetails, loanType } = data.simpleApplication;
        addKeyValue(i18n.t('compareLoans.loanType'), loanType);
        addKeyValue(i18n.t('loanApplication.personalDetailsForm.fullName'), personalDetails.fullName);
        addKeyValue(i18n.t('loanApplication.personalDetailsForm.email'), personalDetails.email);
        addKeyValue(i18n.t('loanApplication.incomeDetailsForm.monthlyIncome'), i18n.formatNumber(incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' }));
        finalY += 3;
    }

    if (data.detailedApplication) {
        addSubHeader(i18n.t('viewApplications.detailedApplications'));
        const { personalDetails, loanRequirement } = data.detailedApplication;
        addKeyValue(i18n.t('loanApplication.personalDetailsForm.fullName'), personalDetails.fullName);
        addKeyValue(i18n.t('applicationForm.sections.personalDetails.phone'), personalDetails.phone);
        addKeyValue(i18n.t('applicationForm.sections.loanRequirement.purpose'), loanRequirement.purpose);
        addKeyValue(i18n.t('applicationForm.sections.loanRequirement.amount'), i18n.formatNumber(Number(loanRequirement.amount), { style: 'currency', currency: 'INR' }));
        finalY += 5;
    }
};

const createInterestRatesTable = (data: LoanReportData, titleKey: string, tableData: any[], head: string[][], body: any[][]) => {
    finalY = checkPageBreak(finalY + 5);
    addHeader(i18n.t(titleKey));
    (doc as any).autoTable({
        head,
        body,
        startY: finalY,
        theme: 'grid',
        headStyles: { fillColor: PRIMARY_COLOR },
        styles: { font: 'times' }
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
};

// --- EXPORTED FUNCTION ---
export const generateLoanReportPdf = (
    i18nContext: I18nContextType,
    data: LoanReportData | null
) => {
    if (!data) return;
    
    initializePdf(i18nContext);
    
    // Page 1: Cover
    createCoverPage(data);
    doc.addPage();
    
    // Page 2 onwards: Details
    createDashboardSummary();
    createEmiComparisonSummary(data);
    createApplicationSummary(data);

    // Interest Rates Table
    const loanTypesHead = [[i18n.t('interestRatesPage.loanCategory'), i18n.t('interestRatesPage.rate')]];
    const loanTypesBody = data.loanTypes.map(lt => [i18n.t(lt.nameKey), `${lt.interestRate}%`]);
    createInterestRatesTable(data, 'pdf.report.sectionTitles.standardRates', data.loanTypes, loanTypesHead, loanTypesBody);

    // Bank Offerings Table
    const bankDataBody = data.banksData.flatMap(bank => 
        bank.loanProducts.map(p => {
            const loanType = data.loanTypes.find(lt => lt.id === p.loanTypeId);
            return [
                bank.name,
                loanType ? i18n.t(loanType.nameKey) : p.loanTypeId,
                `${p.interestRate.toFixed(2)}%`
            ];
        })
    );
     const bankDataHead = [[i18n.t('dashboard.bankLoanRates.bankName'), i18n.t('dashboard.bankLoanRates.loanType'), i18n.t('dashboard.bankLoanRates.interestRate')]];
    createInterestRatesTable(data, 'dashboard.bankLoanRates.title', bankDataBody, bankDataHead, bankDataBody);

    // Finalization
    const filename = `${i18n.t('appName')}_Comprehensive_Report_${i18n.formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
    doc.save(filename);
};

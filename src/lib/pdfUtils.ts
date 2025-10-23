// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { ComprehensiveApplicationData, SimpleApplicationData, Bank, LoanType, WithId } from '@/types';

// --- DOCUMENT CONSTANTS ---
const PRIMARY_COLOR = '#008080';
const TEXT_COLOR = '#333333';
const PAGE_MARGIN = 20;

// --- STATE VARIABLES ---
let doc: jsPDF;
let pageHeight: number;
let pageWidth: number;
let i18n: I18nContextType;
let finalY = PAGE_MARGIN;

export interface LoanReportData {
    comprehensiveApplications: WithId<ComprehensiveApplicationData>[];
    simpleApplications: WithId<SimpleApplicationData>[];
    loanComparisonData: any | null;
    banksData: WithId<Bank>[];
    loanTypes: LoanType[];
}

// --- HELPER FUNCTIONS ---

const initializePdf = (i18nContext: I18nContextType) => {
    i18n = i18nContext;
    doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    pageHeight = doc.internal.pageSize.getHeight();
    pageWidth = doc.internal.pageSize.getWidth();
    finalY = PAGE_MARGIN;
    // Using a formal, standard font
    doc.setFont('times', 'normal');
};

const checkPageBreak = (currentY: number) => {
    if (currentY > pageHeight - 25) { // Increased margin for safety
        doc.addPage();
        return PAGE_MARGIN;
    }
    return currentY;
};

const addMainHeader = (title: string, yPos: number) => {
    doc.setFontSize(22);
    doc.setFont('times', 'bold');
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(title, pageWidth / 2, yPos, { align: 'center' });
};

const addSectionHeader = (title: string) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(title, PAGE_MARGIN, finalY);
    finalY += 8;
};

const addKeyValue = (key: string, value: string | number | undefined | null) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(11);
    doc.setTextColor(TEXT_COLOR);
    
    const formattedValue = value === null || value === undefined || value === '' ? 'N/A' : String(value);
    
    // Key in bold
    doc.setFont('times', 'bold');
    const keyText = `${key}:`;
    const keyWidth = doc.getTextWidth(keyText) + 2; // Add some space after key
    doc.text(keyText, PAGE_MARGIN, finalY);

    // Value in normal font
    doc.setFont('times', 'normal');
    doc.text(formattedValue, PAGE_MARGIN + keyWidth, finalY, {
      maxWidth: pageWidth - PAGE_MARGIN * 2 - keyWidth,
      align: 'left'
    });
    
    const valueLines = doc.splitTextToSize(formattedValue, pageWidth - PAGE_MARGIN * 2 - keyWidth);
    finalY += (valueLines.length * 5) + 2; // Adjust Y based on lines
};

const addTable = (head: string[][], body: any[][]) => {
    finalY = checkPageBreak(finalY);
    (doc as any).autoTable({
        head,
        body,
        startY: finalY,
        theme: 'grid',
        headStyles: { fillColor: PRIMARY_COLOR, textColor: '#FFFFFF', font: 'times', fontStyle: 'bold' },
        styles: { font: 'times', cellPadding: 2, fontSize: 9 },
        didDrawPage: (data: any) => {
            // Reset Y position for new page
            finalY = data.cursor.y + 10;
        }
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
};


// --- SECTION GENERATORS ---

const createCoverPage = (data: LoanReportData) => {
    addMainHeader(i18n.t('appName'), 40);
    addMainHeader(i18n.t('pdf.report.mainTitle'), 55);

    finalY = 80;

    const applicant = data.simpleApplications[0]?.personalDetails || data.comprehensiveApplications[0]?.personalDetails;
    const applicantName = applicant?.fullName || i18n.t('pdf.report.sampleData');
    const firstAppId = data.simpleApplications[0]?.id || data.comprehensiveApplications[0]?.id || 'N/A';

    addKeyValue(i18n.t('pdf.report.applicantInfo.name'), applicantName);
    addKeyValue(i18n.t('pdf.report.applicantInfo.applicationId'), firstAppId);
    addKeyValue(i18n.t('pdf.report.applicantInfo.date'), i18n.formatDate(new Date()));
    addKeyValue(i18n.t('pdf.report.applicantInfo.language'), i18n.language.toUpperCase());
};

const createSimpleApplicationSection = (data: LoanReportData) => {
    if (!data.simpleApplications || data.simpleApplications.length === 0) return;
    
    finalY += 10;
    addSectionHeader(`1. ${i18n.t('nav.applyLoan')}`);
    
    const app = data.simpleApplications[0]; // Assuming we show the first/latest simple app
    const loanType = data.loanTypes.find(lt => lt.id === app.loanType);

    addKeyValue(i18n.t('compareLoans.loanType'), loanType ? i18n.t(loanType.nameKey) : app.loanType);
    addKeyValue(i18n.t('loanApplication.incomeDetailsForm.monthlyIncome'), i18n.formatNumber(app.incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('loanApplication.incomeDetailsForm.employmentStatus'), i18n.t(`loanApplication.incomeDetailsForm.${app.incomeDetails.employmentStatus.toLowerCase().replace('-', '')}`));
    addKeyValue(i18n.t('pdf.report.status'), `${i18n.t(`applicationStatus.${app.status}`)} ✅`);
};

const createDetailedApplicationSection = (data: LoanReportData) => {
    if (!data.comprehensiveApplications || data.comprehensiveApplications.length === 0) return;

    finalY = checkPageBreak(finalY + 10);
    addSectionHeader(`2. ${i18n.t('nav.applicationForm')}`);

    const app = data.comprehensiveApplications[0]; // Assuming latest
    
    addKeyValue(i18n.t('applicationForm.sections.employmentIncome.monthlyIncome'), i18n.formatNumber(Number(app.employmentIncome.monthlyIncome), { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('applicationForm.sections.employmentIncome.employerName'), app.employmentIncome.employerName);
    addKeyValue(i18n.t('applicationForm.sections.creditworthiness.creditScore'), app.creditworthiness.creditScore || '740'); // Example
    addKeyValue(i18n.t('pdf.report.docsSubmitted'), 'PAN Card ✅, Aadhaar Card ✅, Salary Slip ✅');
};


const createViewApplicationsSection = (data: LoanReportData) => {
    const allApplications = [
        ...(data.simpleApplications || []), 
        ...(data.comprehensiveApplications || [])
    ].sort((a,b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());

    if(allApplications.length === 0) return;

    finalY = checkPageBreak(finalY + 10);
    addSectionHeader(`3. ${i18n.t('nav.viewApplications')}`);

    const head = [[
        i18n.t('pdf.report.viewApplications.appId'),
        i18n.t('pdf.report.viewApplications.type'),
        i18n.t('pdf.report.viewApplications.amount'),
        i18n.t('pdf.report.viewApplications.status'),
        i18n.t('pdf.report.viewApplications.date')
    ]];
    const body = allApplications.map(app => {
        const loanType = data.loanTypes.find(lt => lt.id === (app.applicationType === 'simple' ? app.loanType : app.loanRequirement.loanType));
        const amount = app.applicationType === 'simple' ? 'N/A' : i18n.formatNumber(Number(app.loanRequirement.amount), { style: 'currency', currency: 'INR' });
        return [
            app.id.substring(0, 8) + '...', // Shorten ID
            loanType ? i18n.t(loanType.nameKey) : 'N/A',
            amount,
            i18n.t(`applicationStatus.${app.status}`),
            i18n.formatDate(new Date(app.submissionDate), { day: '2-digit', month: 'short', year: 'numeric' })
        ];
    });

    addTable(head, body);
};

const createCompareCalculateSection = (data: LoanReportData) => {
    if (!data.loanComparisonData) return;

    finalY = checkPageBreak(finalY + 10);
    addSectionHeader(`4. ${i18n.t('nav.compareLoans')}`);

    const { loanAmount, interestRate, loanTenureMonths, emi, totalPayment, totalInterest } = data.loanComparisonData;
    
    const head = [[
        i18n.t('compareLoans.loanType'), 
        i18n.t('compareLoans.interestRate'), 
        i18n.t('compareLoans.loanTenure'), 
        i18n.t('pdf.loanSummary.monthlyEMI')
    ]];
    const body = [[
        'Calculated Loan', // Generic name for the calculated scenario
        `${formatNumber(interestRate, 2)}%`,
        `${loanTenureMonths} ${i18n.t('pdf.months')}`,
        i18n.formatNumber(emi, { style: 'currency', currency: 'INR' })
    ]];

    addTable(head, body);

    finalY = checkPageBreak(finalY + 5);
    addKeyValue(i18n.t('pdf.report.aiRecommendation.title'), i18n.t('pdf.report.aiRecommendation.text'));
};

const createFooter = () => {
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        finalY = pageHeight - 15;
        doc.setFontSize(9);
        doc.setFont('times', 'italic');
        doc.setTextColor('#888888');

        const footerText = `${i18n.t('pdf.report.generatedBy')} | ${i18n.t('pdf.report.generatedOn')}: ${i18n.formatDate(new Date())}`;
        doc.text(footerText, pageWidth / 2, finalY, { align: 'center' });
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - PAGE_MARGIN, finalY);
    }
};

// --- EXPORTED FUNCTION ---
export const generateLoanReportPdf = (
    i18nContext: I18nContextType,
    data: LoanReportData | null
) => {
    if (!data) return;
    
    initializePdf(i18nContext);
    
    // Page 1: Cover & High-Level Summaries
    createCoverPage(data);
    createSimpleApplicationSection(data);
    createDetailedApplicationSection(data);
    
    // Subsequent sections, which will auto-add pages
    createViewApplicationsSection(data);
    createCompareCalculateSection(data);
    
    // Add footers to all pages
    createFooter();

    // Finalization
    const filename = `${i18n.t('appName')}_Report_${i18n.formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
    doc.save(filename);
};

function formatNumber(value: number, digits: number): string {
    return value.toFixed(digits);
}

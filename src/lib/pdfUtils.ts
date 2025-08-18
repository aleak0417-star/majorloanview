// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { DetailedApplicationData } from '@/types';

// --- DOCUMENT CONSTANTS ---
const PRIMARY_COLOR = '#008080'; // Deep Teal
const TEXT_COLOR = '#333333';
const SHAPE_COLOR = '#008080';
const PAGE_MARGIN = 20;

let doc: jsPDF;
let finalY = 0;
let pageHeight: number;
let pageWidth: number;
let t: I18nContextType['t'];
let formatNumber: I18nContextType['formatNumber'];
let formatDate: I18nContextType['formatDate'];

// --- HELPER FUNCTIONS ---

const initializePdf = (i18n: I18nContextType) => {
    t = i18n.t;
    formatNumber = i18n.formatNumber;
    formatDate = i18n.formatDate;

    doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    pageHeight = doc.internal.pageSize.getHeight();
    pageWidth = doc.internal.pageSize.getWidth();

    // Set Font to Times New Roman
    doc.setFont('times', 'normal');
    
    finalY = 0; // Reset Y position
};

const checkPageBreak = (currentY: number) => {
    if (currentY > pageHeight - 20) { // 20mm margin from bottom
        doc.addPage();
        return PAGE_MARGIN;
    }
    return currentY;
};

const addSectionHeader = (title: string, shape: 'rectangle' | 'square' | 'circle', yPos: number) => {
    finalY = checkPageBreak(yPos);
    
    doc.setFillColor(SHAPE_COLOR);
    doc.setDrawColor(SHAPE_COLOR);
    doc.setTextColor(PRIMARY_COLOR);
    doc.setFont('times', 'bold');
    doc.setFontSize(14);

    const shapeSize = 5;
    const textX = PAGE_MARGIN + shapeSize + 4;

    switch (shape) {
        case 'rectangle':
            doc.rect(PAGE_MARGIN, finalY - shapeSize / 2, shapeSize * 2, shapeSize, 'F');
            break;
        case 'square':
            doc.rect(PAGE_MARGIN, finalY - shapeSize / 2, shapeSize, shapeSize, 'F');
            break;
        case 'circle':
            doc.circle(PAGE_MARGIN + shapeSize / 2, finalY, shapeSize / 2, 'F');
            break;
    }

    doc.text(title, textX, finalY + 1.5);
    finalY += 10;
    return finalY;
};

const addKeyValuePairs = (data: [string, string][], yPos: number, columns: 1 | 2 = 2) => {
    finalY = checkPageBreak(yPos);
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(TEXT_COLOR);

    let currentX = PAGE_MARGIN;
    const itemWidth = (pageWidth - (PAGE_MARGIN * 2)) / columns;

    data.forEach(([key, value], index) => {
        if (columns === 2) {
            if (index > 0 && index % 2 === 0) {
                finalY = checkPageBreak(finalY + 7);
                currentX = PAGE_MARGIN;
            }
        } else {
             if (index > 0) {
                finalY = checkPageBreak(finalY + 7);
             }
        }

        doc.setFont('times', 'bold');
        const keyWidth = doc.getTextWidth(`${key}: `);
        doc.text(`${key}:`, currentX, finalY);

        doc.setFont('times', 'normal');
        doc.text(value || 'N/A', currentX + keyWidth + 1, finalY);
        
        if (columns === 2) {
            currentX += itemWidth;
        }
    });

    finalY += 12;
    return finalY;
};


// --- SECTION GENERATORS ---

const createCoverPage = (app: DetailedApplicationData | null) => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.coverPage'), 'rectangle', PAGE_MARGIN + 10);
    
    doc.setFontSize(24);
    doc.setFont('times', 'bold');
    doc.setTextColor(TEXT_COLOR);
    doc.text(t('pdf.report.mainTitle'), pageWidth / 2, finalY + 10, { align: 'center' });

    finalY += 20;

    const applicantName = app ? app.personalDetails.fullName : t('pdf.report.sampleData');
    const submissionDate = app ? formatDate(new Date(app.submissionDate)) : formatDate(new Date());

    const coverDetails: [string, string][] = [
      [t('pdf.report.bankNameLabel'), t('pdf.report.bankName')],
      [t('pdf.report.applicantName'), applicantName],
      [t('pdf.report.applicantId'), 'APP-001'],
      [t('pdf.report.date'), submissionDate],
    ];

    addKeyValuePairs(coverDetails, finalY, 1);
    doc.addPage();
    finalY = PAGE_MARGIN + 10;
};

const createApplicantInfoSection = (app: DetailedApplicationData | null) => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.applicantInfo'), 'rectangle', finalY);
    addKeyValuePairs([
        [t('applicationForm.sections.personalDetails.fullName'), app?.personalDetails.fullName ?? 'John Doe'],
        [t('applicationForm.sections.personalDetails.dob'), app?.personalDetails.dob ?? '01/01/1990'],
        [t('applicationForm.sections.personalDetails.phone'), app?.personalDetails.phone ?? 'N/A'],
        [t('applicationForm.sections.personalDetails.email'), app?.personalDetails.email ?? 'N/A'],
        [t('applicationForm.sections.personalDetails.currentAddress'), app?.personalDetails.currentAddress ?? 'N/A'],
        [t('applicationForm.sections.employmentIncome.occupation'), app?.employmentIncome.occupation ?? 'Salaried'],
        [t('applicationForm.sections.employmentIncome.employerName'), app?.employmentIncome.employerName ?? 'ABC Corp'],
    ], finalY);
};

const createLoanRequestSection = (app: DetailedApplicationData | null) => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.loanRequest'), 'square', finalY);
    addKeyValuePairs([
        [t('applicationForm.sections.loanRequirement.loanType'), app?.loanRequirement.loanType ?? 'Home Loan'],
        [t('applicationForm.sections.loanRequirement.amount'), formatNumber(Number(app?.loanRequirement.amount || 5000000), { style: 'currency', currency: 'INR' })],
        [t('applicationForm.sections.loanRequirement.repaymentPeriod'), `${app?.loanRequirement.repaymentPeriod ?? '240'} ${t('pdf.months')}`],
        [t('pdf.report.interestRateOffered'), '8.5% (Floating)'],
    ], finalY);
};

const createFinancialProfileSection = (app: DetailedApplicationData | null) => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.financialProfile'), 'square', finalY);
    addKeyValuePairs([
        [t('applicationForm.sections.employmentIncome.monthlyIncome'), formatNumber(Number(app?.employmentIncome.monthlyIncome || 100000), { style: 'currency', currency: 'INR' })],
        [t('applicationForm.sections.financialPosition.liabilities'), formatNumber(Number(app?.financialPosition.liabilities || 20000), { style: 'currency', currency: 'INR' })],
        [t('applicationForm.sections.financialPosition.assets'), app?.financialPosition.assets ?? 'House, Car'],
        [t('pdf.report.dtiRatio'), '20%'],
    ], finalY);
};

const createCreditAssessmentSection = (app: DetailedApplicationData | null) => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.creditAssessment'), 'circle', finalY);
    addKeyValuePairs([
        [t('applicationForm.sections.creditworthiness.creditScore'), app?.creditworthiness.creditScore ?? '780'],
        [t('pdf.report.loanHistory'), '1 Auto Loan (Closed), 1 Credit Card'],
        [t('pdf.report.repaymentTrack'), 'Excellent, No defaults'],
    ], finalY);
};

const createLoanEligibilitySection = () => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.loanEligibility'), 'rectangle', finalY);
    addKeyValuePairs([
        [t('pdf.report.eligibleAmount'), formatNumber(5000000, { style: 'currency', currency: 'INR' })],
        [t('pdf.report.approvedTenure'), `240 ${t('pdf.months')}`],
        [t('pdf.report.maxEMICapacity'), formatNumber(50000, { style: 'currency', currency: 'INR' })],
    ], finalY);
};

const createEmiPlanSection = () => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.emiPlan'), 'square', finalY);
     addKeyValuePairs([
        [t('pdf.loanSummary.monthlyEMI'), formatNumber(43391, { style: 'currency', currency: 'INR' })],
        [t('pdf.loanSummary.totalInterest'), formatNumber(5413840, { style: 'currency', currency: 'INR' })],
        [t('pdf.loanSummary.totalPayment'), formatNumber(10413840, { style: 'currency', currency: 'INR' })],
    ], finalY);
    // Chart placeholder
    doc.text(t('pdf.report.emiChartPlaceholder'), PAGE_MARGIN, finalY);
    finalY += 10;
};

const createRiskAssessmentSection = () => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.riskAssessment'), 'circle', finalY);
     addKeyValuePairs([
        [t('pdf.report.riskLevel'), 'Low'],
        [t('pdf.report.keyFactors'), 'High Credit Score, Stable Income'],
    ], finalY);
};

const createRecommendationSection = () => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.recommendation'), 'rectangle', finalY);
     addKeyValuePairs([
        [t('pdf.report.loanStatus'), 'Approved'],
        [t('pdf.report.officerComments'), 'Applicant meets all criteria.'],
        [t('pdf.report.nextSteps'), 'Sign loan agreement and submit documents.'],
    ], finalY);
};

const createAppendixSection = () => {
    finalY = addSectionHeader(t('pdf.report.sectionTitles.appendix'), 'rectangle', finalY);
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(TEXT_COLOR);
    doc.text(`- ${t('loanApplication.documentUploadForm.idProof')}\n- ${t('loanApplication.documentUploadForm.addressProof')}\n- ${t('applicationForm.sections.employmentIncome.proofOfIncome')}`, PAGE_MARGIN, finalY);
    finalY += 20;
};


// --- EXPORTED FUNCTION ---
export const generateLoanReportPdf = (
    i18n: I18nContextType,
    detailedApplications: DetailedApplicationData[]
) => {
    initializePdf(i18n);
    
    const latestApp = detailedApplications.length > 0 ? detailedApplications[detailedApplications.length - 1] : null;

    // Build PDF
    createCoverPage(latestApp);
    createApplicantInfoSection(latestApp);
    createLoanRequestSection(latestApp);
    createFinancialProfileSection(latestApp);
    createCreditAssessmentSection(latestApp);
    finalY = checkPageBreak(finalY + 10); // Add space
    createLoanEligibilitySection();
    createEmiPlanSection();
    finalY = checkPageBreak(finalY + 10); // Add space
    createRiskAssessmentSection();
    createRecommendationSection();
    createAppendixSection();

    // Finalization
    const filename = `${t('appName')}_Report_${formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
    doc.save(filename);
};

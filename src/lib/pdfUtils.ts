// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import { calculateLoanDetails } from './loanUtils';

interface LoanReportData {
  loanAmount: number;
  interestRate: number;
  loanTenureMonths: number;
  startDate: Date;
  borrowerName: string;
  loanAccountNumber: string;
  collateral: string;
  // Detailed Application Data
  fatherHusbandName: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  currentAddress: string;
  permanentAddress: string;
  phone: string;
  email: string;
  aadhaarNumber: string;
  occupation: string;
  employerName: string;
  monthlyIncome: number;
  assets: string;
  liabilities: string;
  bankNameBranch: string;
  accountNumber: string;
  loanPurpose: string;
}

const PRIMARY_COLOR = '#008080'; // Deep Teal
const TEXT_COLOR = '#333333';
const HEADER_COLOR = '#2F4F4F'; // Dark Slate Gray
const BORDER_COLOR = '#CCCCCC';

export const generateLoanReportPdf = (i18n: I18nContextType, data: LoanReportData) => {
  const { t, formatNumber, formatDate } = i18n;
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

  const loanDetails = calculateLoanDetails(data.loanAmount, data.interestRate, data.loanTenureMonths);
  if (!loanDetails) return;

  const addHeader = (pageNumber: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(t('appName'), 15, 20);

    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(`${t('pdf.reportGenerated')}: ${formatDate(new Date())}`, 195, 15, { align: 'right' });
    doc.text(`${t('pdf.page')} ${pageNumber} / ${doc.getNumberOfPages()}`, 195, 20, { align: 'right' });
    
    doc.setDrawColor(BORDER_COLOR);
    doc.line(15, 25, 195, 25);
  };
  
  const addFooter = () => {
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        addHeader(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        const footerText = `${t('footer.copyRight', { year: new Date().getFullYear().toString() })}`;
        doc.text(footerText, 105, 287, { align: 'center' });
    }
  };

  const drawSection = (titleKey: string, bodyData: any[][], startY: number) => {
     (doc as any).autoTable({
        startY: startY,
        theme: 'grid',
        headStyles: { fillColor: PRIMARY_COLOR, textColor: 255, fontStyle: 'bold' },
        styles: { cellPadding: 3, fontSize: 10 },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 60 }, 1: { cellWidth: 120 } },
        head: [[{ content: t(titleKey), colSpan: 2, styles: { halign: 'center' } }]],
        body: bodyData,
      });
      return (doc as any).lastAutoTable.finalY + 10;
  }

  // --- PAGE 1: Key Facts Statement & Application Details ---
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(HEADER_COLOR);
  doc.text(t('pdf.kfs.title'), 105, 35, { align: 'center' });

  let finalY = drawSection('pdf.kfs.title', [
    [t('pdf.kfs.borrowerName'), data.borrowerName],
    [t('pdf.kfs.loanAccountNumber'), data.loanAccountNumber],
    [t('pdf.loanSummary.amountApproved'), formatNumber(data.loanAmount, { style: 'currency', currency: 'INR' })],
    [t('pdf.loanSummary.loanDuration'), `${data.loanTenureMonths} ${t('pdf.months')}`],
    [t('pdf.loanSummary.interestRate'), `${formatNumber(data.interestRate)}% p.a. (${t('loanTypes.rateTypes.floating')})`],
    [t('pdf.kfs.collateral'), data.collateral],
    [t('pdf.loanSummary.monthlyEMI'), formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' })],
  ], 45);

  finalY = drawSection('pdf.applicationDetails.personalTitle', [
      [t('applicationForm.sections.personalDetails.fullName'), data.borrowerName],
      [t('applicationForm.sections.personalDetails.fatherHusbandName'), data.fatherHusbandName],
      [t('applicationForm.sections.personalDetails.dob'), data.dob],
      [t('applicationForm.sections.personalDetails.gender'), data.gender],
      [t('applicationForm.sections.personalDetails.maritalStatus'), data.maritalStatus],
      [t('applicationForm.sections.personalDetails.currentAddress'), data.currentAddress],
      [t('applicationForm.sections.personalDetails.permanentAddress'), data.permanentAddress],
      [t('applicationForm.sections.personalDetails.phone'), data.phone],
      [t('applicationForm.sections.personalDetails.email'), data.email],
      [t('applicationForm.sections.personalDetails.idNumber'), data.aadhaarNumber]
  ], finalY);

  // --- PAGE 2: More Application Details ---
  doc.addPage();
  finalY = drawSection('applicationForm.sections.employmentIncome.title', [
      [t('applicationForm.sections.employmentIncome.occupation'), data.occupation],
      [t('applicationForm.sections.employmentIncome.employerName'), data.employerName],
      [t('applicationForm.sections.employmentIncome.monthlyIncome'), formatNumber(data.monthlyIncome, { style: 'currency', currency: 'INR' })],
  ], 35);

  finalY = drawSection('applicationForm.sections.financialPosition.title', [
      [t('applicationForm.sections.financialPosition.assets'), data.assets],
      [t('applicationForm.sections.financialPosition.liabilities'), data.liabilities],
  ], finalY);

   finalY = drawSection('applicationForm.sections.bankDetails.title', [
      [t('applicationForm.sections.bankDetails.bankNameBranch'), data.bankNameBranch],
      [t('applicationForm.sections.bankDetails.accountNumber'), data.accountNumber],
  ], finalY);
  
  finalY = drawSection('applicationForm.sections.loanRequirement.title', [
      [t('applicationForm.sections.loanRequirement.purpose'), data.loanPurpose],
      [t('applicationForm.sections.loanRequirement.amount'), formatNumber(data.loanAmount, { style: 'currency', currency: 'INR' })],
  ], finalY);


  // --- PAGE 3 & onwards: Amortization Schedule ---
  doc.addPage();
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(HEADER_COLOR);
  doc.text(t('pdf.paymentPlan.title'), 105, 35, { align: 'center' });
  
  const paymentScheduleBody = [];
  let remainingBalance = data.loanAmount;
  const monthlyRate = data.interestRate / 12 / 100;

  for (let i = 1; i <= data.loanTenureMonths; i++) {
      const interestForMonth = remainingBalance * monthlyRate;
      const principalForMonth = loanDetails.emi - interestForMonth;
      remainingBalance -= principalForMonth;
      const dueDate = new Date(data.startDate);
      dueDate.setDate(5); // Assuming 5th of each month
      dueDate.setMonth(dueDate.getMonth() + i);
      paymentScheduleBody.push([
          i,
          formatDate(dueDate, { day: '2-digit', month: 'short', year: 'numeric' }),
          formatNumber(principalForMonth, { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }),
          formatNumber(interestForMonth, { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }),
          formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }),
          formatNumber(Math.max(0, remainingBalance), { style: 'currency', currency: 'INR', minimumFractionDigits: 2 })
      ]);
  }
  
  (doc as any).autoTable({
    startY: 45,
    head: [[
      `#`, 
      t('pdf.paymentPlan.dueDate'), 
      t('pdf.loanSummary.principalAmount'),
      t('pdf.loanSummary.totalInterest'),
      t('pdf.paymentPlan.emiAmount'), 
      t('pdf.paymentPlan.balance')
    ]],
    body: paymentScheduleBody,
    theme: 'striped',
    headStyles: { fillColor: PRIMARY_COLOR, textColor: 255 },
    styles: { fontSize: 8, cellPadding: 2 },
    didDrawPage: (data: any) => { 
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(HEADER_COLOR);
        doc.text(t('pdf.paymentPlan.title'), 105, 35, { align: 'center' });
        data.settings.startY = 45;
    }
  });

  // --- Final Page: Disclaimers and Contact Info ---
  doc.addPage();
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(HEADER_COLOR);
  doc.text(t('pdf.disclaimers.title'), 105, 35, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(TEXT_COLOR);
  doc.text(t('pdf.disclaimers.discrepancyTitle'), 15, 50);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(t('pdf.disclaimers.discrepancyText'), 15, 57, { maxWidth: 180 });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.disclaimers.fraudWarningTitle'), 15, 75);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(t('pdf.disclaimers.fraudWarningText'), 15, 82, { maxWidth: 180 });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.disclaimers.contactTitle'), 15, 100);
  (doc as any).autoTable({
    startY: 105,
    theme: 'plain',
    styles: { fontSize: 10 },
    body: [
        [t('pdf.disclaimers.supportHelpline'), '1800-123-4567'],
        [t('pdf.disclaimers.supportEmail'), 'support@loanview.example'],
        [t('pdf.disclaimers.branchContact'), t('pdf.sampleData.branchAddress')],
    ]
  });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.signatures.title'), 15, 140);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(t('pdf.signatures.agreementText'), 15, 147, { maxWidth: 180 });
  
  // Signature areas
  doc.setDrawColor(BORDER_COLOR);
  // Borrower
  doc.line(15, 180, 85, 180);
  doc.text(t('pdf.signatures.borrower'), 15, 185);
  // Bank Officer
  doc.line(125, 180, 195, 180);
  doc.text(t('pdf.signatures.bankOfficer'), 125, 185);


  // --- Final Touches ---
  const pageCount = doc.getNumberOfPages();
  doc.setPage(1);
  addFooter();
  
  const filename = `${t('appName')}_${t('pdf.loanSummary.title')}_${data.loanAccountNumber}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

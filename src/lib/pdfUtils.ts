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
}

const PRIMARY_COLOR = '#008080'; // Deep Teal from theme
const SECONDARY_COLOR = '#333333'; // Dark Gray for text
const LIGHT_GRAY_COLOR = '#F0F0F0';

export const generateLoanReportPdf = (i18n: I18nContextType, data: LoanReportData) => {
  const { t, formatNumber, formatDate } = i18n;
  const doc = new jsPDF();

  const loanDetails = calculateLoanDetails(data.loanAmount, data.interestRate, data.loanTenureMonths);
  if (!loanDetails) return;
  
  const endDate = new Date(data.startDate);
  endDate.setMonth(endDate.getMonth() + data.loanTenureMonths);

  // --- Helper Functions ---
  const addHeader = (title: string) => {
    doc.setFontSize(18);
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(title, 14, 20);
    doc.setDrawColor(PRIMARY_COLOR);
    doc.line(14, 22, 196, 22);
  };

  const addFooter = () => {
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      const text = `${t('appName')} | ${t('pdf.page')} ${i} / ${pageCount}`;
      doc.text(text, 14, 287);
    }
  };

  const addExplanatoryText = (y: number, titleKey: string, value: string, explanationKey: string, explanationSubs?: Record<string, string | number>) => {
    doc.setFontSize(12);
    doc.setTextColor(SECONDARY_COLOR);
    doc.text(t(titleKey), 14, y);
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(value, 14, y + 8);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(t(explanationKey, explanationSubs), 14, y + 15, { maxWidth: 180 });
    return y + 30; // Return new y position
  };


  // --- PAGE 1: Loan Summary ---
  addHeader(t('pdf.loanSummary.title'));
  
  let currentY = 40;

  currentY = addExplanatoryText(
    currentY,
    'pdf.loanSummary.amountApproved',
    formatNumber(data.loanAmount, { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }),
    'pdf.loanSummary.explainAmount'
  );

  currentY = addExplanatoryText(
    currentY,
    'pdf.loanSummary.monthlyEMI',
    formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' }),
    'pdf.loanSummary.explainEMI'
  );

  currentY = addExplanatoryText(
    currentY,
    'pdf.loanSummary.interestRate',
    `${formatNumber(data.interestRate)}%`,
    'pdf.loanSummary.explainRate',
    { rate: data.interestRate }
  );
  
  currentY = addExplanatoryText(
    currentY,
    'pdf.loanSummary.loanDuration',
    `${data.loanTenureMonths} ${t('pdf.months')}`,
    'pdf.loanSummary.explainDuration',
    { months: data.loanTenureMonths, years: (data.loanTenureMonths / 12).toFixed(1) }
  );

  currentY = addExplanatoryText(
    currentY,
    'pdf.loanSummary.totalPayable',
    formatNumber(loanDetails.totalPayment, { style: 'currency', currency: 'INR' }),
    'pdf.loanSummary.explainTotalPayable'
  );

  // Dates don't need the same large-font treatment, so we do them separately.
  doc.setFontSize(12);
  doc.setTextColor(SECONDARY_COLOR);
  doc.text(t('pdf.loanSummary.loanTerm'), 14, currentY);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`${t('pdf.loanSummary.loanStartDate')}: ${formatDate(data.startDate)}`, 14, currentY + 7);
  doc.text(`${t('pdf.loanSummary.loanEndDate')}: ${formatDate(endDate)}`, 14, currentY + 14);


  // --- PAGE 2: Payment Plan ---
  doc.addPage();
  addHeader(t('pdf.paymentPlan.title'));
  
  doc.setFontSize(12);
  doc.text(t('pdf.paymentPlan.emiBreakdown'), 14, 35);
  doc.text(t('pdf.paymentPlan.paymentSchedule'), 105, 35);
  
  (doc as any).autoTable({
    startY: 40,
    head: [[t('pdf.paymentPlan.component'), t('pdf.paymentPlan.amount')]],
    body: [
        [t('pdf.loanSummary.principalAmount'), formatNumber(loanDetails.principal, {style: 'currency', currency: 'INR'})],
        [t('pdf.loanSummary.totalInterest'), formatNumber(loanDetails.totalInterest, {style: 'currency', currency: 'INR'})],
    ],
    theme: 'striped',
    headStyles: { fillColor: PRIMARY_COLOR },
    margin: { right: 106 }
  });

  // Simplified Payment Schedule
  const paymentScheduleBody = [];
  for (let i = 1; i <= 12; i++) { // Show first 12 months as example
      const dueDate = new Date(data.startDate);
      dueDate.setMonth(dueDate.getMonth() + i);
      paymentScheduleBody.push([
          i,
          formatDate(dueDate, { month: 'long', year: 'numeric' }),
          formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' })
      ]);
  }
  (doc as any).autoTable({
    startY: 40,
    head: [[t('pdf.paymentPlan.month'), t('pdf.paymentPlan.dueDate'), t('pdf.paymentPlan.emiAmount')]],
    body: paymentScheduleBody,
    theme: 'grid',
    headStyles: { fillColor: PRIMARY_COLOR },
    margin: { left: 105 }
  });
  let finalY = (doc as any).lastAutoTable.finalY;
  if(finalY < 80) finalY = 80;
  doc.setFontSize(9);
  doc.setTextColor(150);
  doc.text(t('pdf.paymentPlan.scheduleNote'), 105, finalY + 5);

  // --- PAGE 3: Helpful Information ---
  doc.addPage();
  addHeader(t('pdf.helpfulInfo.title'));

  doc.setFontSize(12);
  doc.setTextColor(PRIMARY_COLOR);
  doc.text(t('pdf.helpfulInfo.latePaymentCharges'), 14, 35);
  (doc as any).autoTable({
    startY: 40,
    theme: 'grid',
    head: [[t('pdf.helpfulInfo.daysPastDue'), t('pdf.helpfulInfo.charge')]],
    body: [
      ['1-15 ' + t('pdf.days'), '2% ' + t('pdf.ofEMI')],
      ['16-30 ' + t('pdf.days'), '5% ' + t('pdf.ofEMI')],
      ['30+ ' + t('pdf.days'), '10% ' + t('pdf.ofEMI') + ' + ' + t('pdf.legalAction')],
    ]
  });
  
  finalY = (doc as any).lastAutoTable.finalY;
  doc.text(t('pdf.helpfulInfo.tipsToSave'), 14, finalY + 15);
  doc.setFontSize(10);
  doc.setTextColor(SECONDARY_COLOR);
  doc.text(`- ${t('pdf.helpfulInfo.tip1')}`, 16, finalY + 22);
  doc.text(`- ${t('pdf.helpfulInfo.tip2')}`, 16, finalY + 29);

  doc.setFontSize(12);
  doc.setTextColor(PRIMARY_COLOR);
  doc.text(t('pdf.helpfulInfo.contact'), 14, finalY + 44);
  doc.setFontSize(10);
  doc.setTextColor(SECONDARY_COLOR);
  doc.text(`${t('pdf.helpfulInfo.officerName')}: ${t('pdf.sampleData.officerName')}`, 14, finalY + 51);
  doc.text(`${t('pdf.helpfulInfo.officerContact')}: ${t('pdf.sampleData.officerContact')}`, 14, finalY + 58);


  // --- PAGE 4: Signatures ---
  doc.addPage();
  addHeader(t('pdf.signatures.title'));

  doc.setDrawColor(SECONDARY_COLOR);
  // Borrower Box
  doc.rect(14, 40, 80, 60); // x, y, width, height
  doc.text(t('pdf.signatures.borrower'), 16, 45);
  doc.line(16, 85, 92, 85); // Signature line
  doc.text(t('pdf.signatures.signature'), 16, 90);

  // Bank Box
  doc.rect(116, 40, 80, 60);
  doc.text(t('pdf.signatures.bankOfficer'), 118, 45);
  doc.line(118, 85, 194, 85); // Signature line
  doc.text(t('pdf.signatures.signature'), 118, 90);

  // --- Final Touches ---
  addFooter();
  
  // Sanitize filename
  const filename = `${t('appName')}_${t('pdf.loanSummary.title')}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

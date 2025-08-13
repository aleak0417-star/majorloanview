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

const PRIMARY_COLOR = '#008080';
const TEXT_COLOR = '#333333';
const LIGHT_GRAY_COLOR = '#f7f7f7';

export const generateLoanReportPdf = (i18n: I18nContextType, data: LoanReportData) => {
  const { t, formatNumber, formatDate } = i18n;
  const doc = new jsPDF();

  const loanDetails = calculateLoanDetails(data.loanAmount, data.interestRate, data.loanTenureMonths);
  if (!loanDetails) return;

  const endDate = new Date(data.startDate);
  endDate.setMonth(endDate.getMonth() + data.loanTenureMonths);

  // --- Helper Functions ---
  const addHeader = (title: string, pageNumber: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(t('appName'), 14, 22);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(TEXT_COLOR);
    doc.text(title, 14, 30);
    
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(`${t('pdf.reportGenerated')}: ${formatDate(new Date())}`, 196, 22, { align: 'right' });
    doc.text(`${t('pdf.page')} ${pageNumber}`, 196, 30, { align: 'right' });
    
    doc.setDrawColor(PRIMARY_COLOR);
    doc.line(14, 35, 196, 35);
  };

  const addFooter = () => {
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      const text = `${t('footer.copyRight', { year: new Date().getFullYear().toString() })}`;
      doc.text(text, 105, 287, { align: 'center' });
    }
  };

  const addInfoBox = (y: number, titleKey: string, value: string, explanationKey: string, explanationSubs?: Record<string, string | number>) => {
    doc.setFillColor(LIGHT_GRAY_COLOR);
    doc.roundedRect(14, y, 182, 30, 3, 3, 'F');
    
    doc.setFontSize(11);
    doc.setTextColor(TEXT_COLOR);
    doc.setFont('helvetica', 'bold');
    doc.text(t(titleKey), 20, y + 8);
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(value, 190, y + 8, { align: 'right' });
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(t(explanationKey, explanationSubs), 20, y + 18, { maxWidth: 160 });
    return y + 35; // Return new y position
  };

  // --- PAGE 1: Loan Summary ---
  addHeader(t('pdf.loanSummary.title'), 1);
  
  let currentY = 50;

  currentY = addInfoBox(
    currentY,
    'pdf.loanSummary.amountApproved',
    formatNumber(data.loanAmount, { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }),
    'pdf.loanSummary.explainAmount'
  );
  
  currentY = addInfoBox(
    currentY,
    'pdf.loanSummary.monthlyEMI',
    formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' }),
    'pdf.loanSummary.explainEMI'
  );
  
  currentY = addInfoBox(
    currentY,
    'pdf.loanSummary.interestRate',
    `${formatNumber(data.interestRate)}%`,
    'pdf.loanSummary.explainRate',
    { rate: data.interestRate }
  );
  
  currentY = addInfoBox(
    currentY,
    'pdf.loanSummary.loanDuration',
    `${data.loanTenureMonths} ${t('pdf.months')}`,
    'pdf.loanSummary.explainDuration',
    { months: data.loanTenureMonths, years: (data.loanTenureMonths / 12).toFixed(1) }
  );
  
  currentY = addInfoBox(
    currentY,
    'pdf.loanSummary.totalPayable',
    formatNumber(loanDetails.totalPayment, { style: 'currency', currency: 'INR' }),
    'pdf.loanSummary.explainTotalPayable'
  );

  doc.setFontSize(12);
  doc.setTextColor(TEXT_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.loanSummary.loanTerm'), 14, currentY);
  (doc as any).autoTable({
    startY: currentY + 5,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 2 },
    body: [
      [t('pdf.loanSummary.loanStartDate'), formatDate(data.startDate)],
      [t('pdf.loanSummary.loanEndDate'), formatDate(endDate)],
    ]
  });

  // --- PAGE 2: Payment Plan ---
  doc.addPage();
  addHeader(t('pdf.paymentPlan.title'), 2);
  
  (doc as any).autoTable({
    startY: 45,
    head: [[t('pdf.paymentPlan.component'), t('pdf.paymentPlan.amount')]],
    body: [
        [t('pdf.loanSummary.principalAmount'), formatNumber(loanDetails.principal, {style: 'currency', currency: 'INR'})],
        [t('pdf.loanSummary.totalInterest'), formatNumber(loanDetails.totalInterest, {style: 'currency', currency: 'INR'})],
        [{ content: t('pdf.loanSummary.totalPayable'), styles: { fontStyle: 'bold' } }, { content: formatNumber(loanDetails.totalPayment, {style: 'currency', currency: 'INR'}), styles: { fontStyle: 'bold' } }],
    ],
    theme: 'striped',
    headStyles: { fillColor: PRIMARY_COLOR, textColor: 255 },
    didDrawPage: (data: any) => { addHeader(t('pdf.paymentPlan.title'), 2); }
  });

  let finalY = (doc as any).lastAutoTable.finalY + 10;
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.paymentPlan.repaymentSchedule'), 14, finalY);

  const paymentScheduleBody = [];
  let remainingBalance = data.loanAmount;
  const monthlyRate = data.interestRate / 12 / 100;

  for (let i = 1; i <= data.loanTenureMonths; i++) {
      const interestForMonth = remainingBalance * monthlyRate;
      const principalForMonth = loanDetails.emi - interestForMonth;
      remainingBalance -= principalForMonth;
      const dueDate = new Date(data.startDate);
      dueDate.setMonth(dueDate.getMonth() + i);
      paymentScheduleBody.push([
          i,
          formatDate(dueDate, { month: 'short', year: 'numeric' }),
          formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' }),
          formatNumber(principalForMonth, { style: 'currency', currency: 'INR' }),
          formatNumber(interestForMonth, { style: 'currency', currency: 'INR' }),
          formatNumber(Math.max(0, remainingBalance), { style: 'currency', currency: 'INR' })
      ]);
  }
  
  (doc as any).autoTable({
    startY: finalY + 5,
    head: [[
      t('pdf.paymentPlan.month'), 
      t('pdf.paymentPlan.dueDate'), 
      t('pdf.paymentPlan.emiAmount'), 
      t('pdf.loanSummary.principalAmount'),
      t('pdf.loanSummary.totalInterest'),
      t('pdf.paymentPlan.balance')
    ]],
    body: paymentScheduleBody,
    theme: 'grid',
    headStyles: { fillColor: PRIMARY_COLOR, textColor: 255 },
    styles: { fontSize: 8 },
    didDrawPage: (data: any) => { 
        addHeader(t('pdf.paymentPlan.title'), doc.getCurrentPageInfo().pageNumber);
        data.settings.startY = 45; // Reset startY for new pages
    }
  });


  // --- PAGE 3: Helpful Information ---
  doc.addPage();
  addHeader(t('pdf.helpfulInfo.title'), doc.getCurrentPageInfo().pageNumber);

  doc.setFontSize(14);
  doc.setTextColor(PRIMARY_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.helpfulInfo.latePaymentCharges'), 14, 50);
  (doc as any).autoTable({
    startY: 55,
    theme: 'grid',
    head: [[t('pdf.helpfulInfo.daysPastDue'), t('pdf.helpfulInfo.charge')]],
    body: [
      [`1-15 ${t('pdf.days')}`, `2% ${t('pdf.ofEMI')}`],
      [`16-30 ${t('pdf.days')}`, `5% ${t('pdf.ofEMI')}`],
      [`30+ ${t('pdf.days')}`, `10% ${t('pdf.ofEMI')} + ${t('pdf.legalAction')}`],
    ]
  });
  
  finalY = (doc as any).lastAutoTable.finalY;
  
  doc.setFontSize(14);
  doc.setTextColor(PRIMARY_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.helpfulInfo.tipsToSave'), 14, finalY + 15);
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR);
  doc.text(`- ${t('pdf.helpfulInfo.tip1')}`, 16, finalY + 22, { maxWidth: 180 });
  doc.text(`- ${t('pdf.helpfulInfo.tip2')}`, 16, finalY + 32, { maxWidth: 180 });

  doc.setFontSize(14);
  doc.setTextColor(PRIMARY_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.helpfulInfo.contact'), 14, finalY + 47);
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR);
  (doc as any).autoTable({
    startY: finalY + 52,
    theme: 'plain',
    body: [
        [t('pdf.helpfulInfo.officerName'), t('pdf.sampleData.officerName')],
        [t('pdf.helpfulInfo.officerContact'), t('pdf.sampleData.officerContact')],
    ]
  });

  // --- PAGE 4: Signatures ---
  doc.addPage();
  addHeader(t('pdf.signatures.title'), doc.getCurrentPageInfo().pageNumber);

  doc.setDrawColor(150);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(t('pdf.signatures.agreementText'), 14, 50, { maxWidth: 180 });

  // Borrower Box
  doc.rect(14, 80, 85, 50); // x, y, width, height
  doc.text(t('pdf.signatures.borrower'), 16, 85);
  doc.line(16, 115, 97, 115); // Signature line
  doc.text(t('pdf.signatures.signature'), 16, 120);
  doc.line(16, 125, 97, 125); // Date line
  doc.text(t('pdf.signatures.date'), 16, 130);

  // Bank Box
  doc.rect(111, 80, 85, 50);
  doc.text(t('pdf.signatures.bankOfficer'), 113, 85);
  doc.line(113, 115, 194, 115); // Signature line
  doc.text(t('pdf.signatures.signature'), 113, 120);
  doc.line(113, 125, 194, 125); // Date line
  doc.text(t('pdf.signatures.date'), 113, 130);

  // --- Final Touches ---
  addFooter();
  
  const filename = `${t('appName')}_${t('pdf.loanSummary.title')}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

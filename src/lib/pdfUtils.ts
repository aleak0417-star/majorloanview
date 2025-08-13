// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { LoanDetails } from './loanUtils';
import type { DetailedApplicationData } from '@/types';

type LoanReportData = (LoanDetails & { loanAmount: number; interestRate: number; loanTenureMonths: number; }) | null;

const PRIMARY_COLOR = '#008080';
const HEADER_COLOR = '#2F4F4F';
const TEXT_COLOR = '#333333';
const BORDER_COLOR = '#CCCCCC';

// Sample data for when no calculated data is available
const createSampleLoanData = (): NonNullable<LoanReportData> => ({
  loanAmount: 500000,
  interestRate: 8.5,
  loanTenureMonths: 60,
  emi: 10258,
  principal: 500000,
  totalInterest: 115480,
  totalPayment: 615480,
});

export const generateLoanReportPdf = (i18n: I18nContextType, loanCalculationData: LoanReportData, applicationData: DetailedApplicationData | null) => {
  const { t, formatNumber, formatDate } = i18n;
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  let finalY = 40;

  const loanData = loanCalculationData || createSampleLoanData();

  // --- HELPER FUNCTIONS ---
  const addHeaderFooter = () => {
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(PRIMARY_COLOR);
      doc.text(t('appName'), 15, 20);

      doc.setFontSize(10);
      doc.setTextColor(150);
      doc.text(`${t('pdf.reportGenerated')}: ${formatDate(new Date())}`, pageWidth - 15, 15, { align: 'right' });
      doc.text(`${t('pdf.page')} ${i} / ${pageCount}`, pageWidth - 15, 20, { align: 'right' });

      doc.setDrawColor(BORDER_COLOR);
      doc.line(15, 25, pageWidth - 15, 25);

      doc.setFontSize(8);
      doc.setTextColor(150);
      const footerText = `${t('footer.copyRight', { year: new Date().getFullYear().toString() })}`;
      doc.text(footerText, pageWidth / 2, pageHeight - 10, { align: 'center' });
    }
  };

  const addSectionTitle = (title: string, y: number) => {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(HEADER_COLOR);
    doc.text(title, 15, y);
    doc.setDrawColor(PRIMARY_COLOR);
    doc.setLineWidth(0.5);
    doc.line(15, y + 2, pageWidth - 15, y + 2);
    return y + 10;
  };

  const createTwoColumnTable = (data: Record<string, any>, y: number) => {
     (doc as any).autoTable({
        startY: y,
        theme: 'plain',
        body: Object.entries(data).map(([key, value]) => [t(key), value || 'N/A']),
        styles: { fontSize: 9, cellPadding: 1.5, textColor: TEXT_COLOR },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    });
    return (doc as any).lastAutoTable.finalY + 5;
  }

  // --- LOAN APPLICATION SUMMARY ---
  if (applicationData) {
    finalY = addSectionTitle(t('pdf.applicationSummary.title'), finalY);
    
    // Personal Details
    finalY = createTwoColumnTable({
      'applicationForm.sections.personalDetails.fullName': applicationData.personalDetails.fullName,
      'applicationForm.sections.personalDetails.dob': applicationData.personalDetails.dob,
      'applicationForm.sections.personalDetails.phone': applicationData.personalDetails.phone,
      'applicationForm.sections.personalDetails.email': applicationData.personalDetails.email,
      'applicationForm.sections.personalDetails.currentAddress': applicationData.personalDetails.currentAddress,
    }, finalY);

    // Loan Requirement
     finalY = createTwoColumnTable({
      'applicationForm.sections.loanRequirement.purpose': applicationData.loanRequirement.purpose,
      'applicationForm.sections.loanRequirement.amount': applicationData.loanRequirement.amount,
      'applicationForm.sections.loanRequirement.repaymentPeriod': applicationData.loanRequirement.repaymentPeriod,
    }, finalY);

    finalY += 5; // Add extra space before next section
  }

  // --- KEY FACTS STATEMENT ---
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(PRIMARY_COLOR);
  doc.text(t('pdf.keyFacts.title'), pageWidth / 2, finalY, { align: 'center' });
  finalY += 8;

  const keyFactsBody = [
    [t('pdf.loanSummary.loanAmount'), formatNumber(loanData.loanAmount, { style: 'currency', currency: 'INR' })],
    [t('pdf.loanSummary.interestRate'), `${formatNumber(loanData.interestRate, { minimumFractionDigits: 2 })}%`],
    [t('pdf.loanSummary.tenure'), `${loanData.loanTenureMonths / 12} ${t('pdf.years')}`],
    [t('pdf.loanSummary.monthlyEMI', { currency: 'INR' }), formatNumber(loanData.emi, { style: 'currency', currency: 'INR' })],
    [t('pdf.loanSummary.totalInterest', { currency: 'INR' }), formatNumber(loanData.totalInterest, { style: 'currency', currency: 'INR' })],
    [t('pdf.loanSummary.totalPayment', { currency: 'INR' }), formatNumber(loanData.totalPayment, { style: 'currency', currency: 'INR' })]
  ];

  (doc as any).autoTable({
    startY: finalY,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 2, textColor: TEXT_COLOR },
    headStyles: { fontStyle: 'bold', textColor: HEADER_COLOR },
    body: keyFactsBody,
    columnStyles: { 0: { fontStyle: 'bold' } },
  });
  finalY = (doc as any).lastAutoTable.finalY + 15;


  // --- AMORTIZATION SCHEDULE ---
  doc.addPage();
  finalY = 40;
  finalY = addSectionTitle(t('pdf.paymentPlan.title'), finalY);

  const scheduleBody: (string | number)[][] = [];
  let balance = loanData.loanAmount;
  const monthlyRate = loanData.interestRate / 12 / 100;

  for (let i = 1; i <= loanData.loanTenureMonths; i++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = loanData.emi - interestPayment;
    balance -= principalPayment;
    scheduleBody.push([
      i,
      formatNumber(principalPayment, { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }),
      formatNumber(interestPayment, { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }),
      formatNumber(Math.max(0, balance), { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }),
    ]);
  }

  (doc as any).autoTable({
    startY: finalY,
    theme: 'grid',
    headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
    bodyStyles: { fontSize: 9 },
    head: [[
      `#`,
      t('pdf.paymentPlan.principal', { currency: 'INR' }),
      t('pdf.paymentPlan.interest', { currency: 'INR' }),
      t('pdf.paymentPlan.balance', { currency: 'INR' })
    ]],
    body: scheduleBody,
  });

  // --- DISCLAIMERS AND SUPPORT ---
  finalY = (doc as any).lastAutoTable.finalY;
  if (pageHeight - finalY < 50) { // Check if there's enough space
    doc.addPage();
    finalY = 40;
  } else {
    finalY += 15;
  }

  finalY = addSectionTitle(t('pdf.disclaimers.title'), finalY);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(TEXT_COLOR);
  const disclaimerText = doc.splitTextToSize(`${t('pdf.disclaimers.discrepancy')}\n\n${t('pdf.disclaimers.fraudWarning')}`, pageWidth - 30);
  doc.text(disclaimerText, 15, finalY);
  finalY += disclaimerText.length * 4 + 5;

  doc.setFont('helvetica', 'bold');
  doc.text(t('pdf.support.title'), 15, finalY);
  finalY += 5;
  doc.setFont('helvetica', 'normal');
  doc.text(`${t('pdf.support.helpline')}: 1-800-LOAN-VIEW`, 15, finalY);

  // --- FINALIZATION ---
  addHeaderFooter();

  const filename = `${t('appName')}_Report_${formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { LoanDetails } from './loanUtils';
import type { DetailedApplicationData, Bank, LoanMetric, LoanType, SimpleApplicationData } from '@/types';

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
const BORDER_COLOR = '#CCCCCC';


export const generateLoanReportPdf = (i18n: I18nContextType, reportData: ReportData) => {
  const { t, formatNumber, formatDate } = i18n;
  const { metrics, loanTypes, banks, loanCalculation, detailedApplications, simpleApplications } = reportData;

  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  let finalY = 0;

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
  
  const checkPageBreak = (currentY: number) => {
    if (currentY > pageHeight - 30) {
        doc.addPage();
        return 35;
    }
    return currentY;
  }

  // --- START PDF GENERATION ---
  
  finalY = 35;

  // --- APPLICATION SUMMARIES ---
  if (simpleApplications.length > 0 || detailedApplications.length > 0) {
    finalY = addSectionTitle(t('pdf.applicationSummary.title_plural'), finalY);
    
    // Simple Applications
    if (simpleApplications.length > 0) {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(TEXT_COLOR);
        doc.text(t('viewApplications.simpleApplications'), 15, finalY);
        finalY += 6;

        simpleApplications.forEach((app, index) => {
             const body = [
                [t('loanApplication.personalDetailsForm.fullName'), app.personalDetails.fullName],
                [t('loanApplication.selectLoanType'), app.loanType],
                [t('loanApplication.incomeDetailsForm.monthlyIncome'), formatNumber(app.incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' })],
                [t('viewApplications.submittedOn'), formatDate(new Date(app.submissionDate))],
            ];
            (doc as any).autoTable({
                startY: finalY,
                theme: 'plain',
                body: body,
                styles: { fontSize: 9, cellPadding: 1.5, textColor: TEXT_COLOR },
                columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
                margin: { left: 15 }
            });
            finalY = (doc as any).lastAutoTable.finalY + 3;
            if (index < simpleApplications.length - 1) {
                doc.setDrawColor(BORDER_COLOR);
                doc.line(15, finalY, pageWidth - 15, finalY);
                finalY += 3;
            }
             finalY = checkPageBreak(finalY + 10);
        });
        finalY += 5;
    }
    
    // Detailed Applications
    if (detailedApplications.length > 0) {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(TEXT_COLOR);
        doc.text(t('viewApplications.detailedApplications'), 15, finalY);
        finalY += 6;

        detailedApplications.forEach((app, index) => {
            const body = [
                [t('applicationForm.sections.personalDetails.fullName'), app.personalDetails.fullName],
                [t('applicationForm.sections.loanRequirement.purpose'), app.loanRequirement.purpose],
                [t('applicationForm.sections.loanRequirement.amount'), app.loanRequirement.amount],
                [t('viewApplications.submittedOn'), formatDate(new Date(app.submissionDate))],
            ];
             (doc as any).autoTable({
                startY: finalY,
                theme: 'plain',
                body: body,
                styles: { fontSize: 9, cellPadding: 1.5, textColor: TEXT_COLOR },
                columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
                margin: { left: 15 }
            });
            finalY = (doc as any).lastAutoTable.finalY + 3;
            if (index < detailedApplications.length - 1) {
                doc.setDrawColor(BORDER_COLOR);
                doc.line(15, finalY, pageWidth - 15, finalY);
                finalY += 3;
            }
             finalY = checkPageBreak(finalY + 10);
        });
    }

    doc.addPage();
    finalY = 35;
  }
  
  // --- DASHBOARD SUMMARY ---
  finalY = addSectionTitle(t('pdf.dashboardSummary.title'), finalY);
  const metricsBody = metrics.map(metric => {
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
        styles: { fontSize: 9, cellPadding: 1.5, textColor: TEXT_COLOR },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    });
  finalY = (doc as any).lastAutoTable.finalY + 10;
  
  finalY = checkPageBreak(finalY);


  // --- LOAN CALCULATION SUMMARY ---
  if (loanCalculation) {
    finalY = addSectionTitle(t('pdf.loanCalculation.title'), finalY);
    const calculationBody = [
        [t('pdf.loanSummary.loanAmount'), formatNumber(loanCalculation.loanAmount, { style: 'currency', currency: 'INR' })],
        [t('pdf.loanSummary.interestRate'), `${formatNumber(loanCalculation.interestRate, { minimumFractionDigits: 2 })}%`],
        [t('pdf.loanSummary.tenure'), `${loanCalculation.loanTenureMonths} ${t('pdf.months')}`],
        [t('pdf.loanSummary.monthlyEMI'), formatNumber(loanCalculation.emi, { style: 'currency', currency: 'INR' })],
        [t('pdf.loanSummary.totalInterest'), formatNumber(loanCalculation.totalInterest, { style: 'currency', currency: 'INR' })],
        [t('pdf.loanSummary.totalPayment'), formatNumber(loanCalculation.totalPayment, { style: 'currency', currency: 'INR' })]
    ];
     (doc as any).autoTable({
        startY: finalY,
        theme: 'grid',
        headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
        body: calculationBody,
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 } },
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
  }
  
  finalY = checkPageBreak(finalY);
  

  // --- LOAN TYPES ---
  finalY = addSectionTitle(t('pdf.interestRates.title'), finalY);
  (doc as any).autoTable({
    startY: finalY,
    theme: 'grid',
    headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
    bodyStyles: { fontSize: 9 },
    head: [[t('interestRatesPage.loanCategory'), t('interestRatesPage.rate')]],
    body: loanTypes.map(lt => [t(lt.nameKey), `${formatNumber(lt.interestRate)}%`]),
  });
  finalY = (doc as any).lastAutoTable.finalY + 10;
  
  // --- BANK OFFERINGS ---
  if (finalY > pageHeight - 60) {
      doc.addPage();
      finalY = 35;
  }
  
  finalY = addSectionTitle(t('pdf.bankOfferings.title'), finalY);
  const bankOfferingsBody = banks.flatMap(bank => 
    bank.loanProducts.map(product => {
        const loanType = loanTypes.find(lt => lt.id === product.loanTypeId);
        return [bank.name, loanType ? t(loanType.nameKey) : product.loanTypeId, `${formatNumber(product.interestRate, {minimumFractionDigits: 2})}%`];
    })
  );
  (doc as any).autoTable({
    startY: finalY,
    theme: 'striped',
    headStyles: { fillColor: HEADER_COLOR, textColor: 255, fontSize: 10 },
    bodyStyles: { fontSize: 9 },
    head: [[t('dashboard.bankLoanRates.bankName'), t('dashboard.bankLoanRates.loanType'), t('dashboard.bankLoanRates.interestRate')]],
    body: bankOfferingsBody,
  });


  // --- FINALIZATION ---
  addHeaderFooter();

  const filename = `${t('appName')}_Report_${formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

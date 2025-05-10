// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { LoanMetric, LoanType, Bank } from '@/types';

export const generateDashboardPdf = (
  i18n: I18nContextType,
  dashboardMetrics: LoanMetric[],
  loanTypes: LoanType[],
  banksData: Bank[]
) => {
  const { t, formatNumber } = i18n;
  const doc = new jsPDF();
  let yPos = 20;

  // 1. Title
  doc.setFontSize(18);
  const appName = t('appName');
  const dashboardTitle = t('dashboard.title');
  const summaryText = t('pdf.summary');
  doc.text(`${appName} - ${dashboardTitle} ${summaryText}`, 14, yPos);
  yPos += 15;

  // 2. Dashboard Metrics
  doc.setFontSize(14);
  doc.text(t('pdf.dashboardMetrics'), 14, yPos);
  yPos += 8;
  doc.setFontSize(10);
  dashboardMetrics.forEach(metric => {
    const displayValue = typeof metric.value === 'number'
      ? formatNumber(metric.value, metric.currency ? { style: 'currency', currency: metric.currency } : {})
      : metric.value;
    const text = `${t(metric.labelKey)}: ${metric.percentage ? `${displayValue}%` : displayValue}`;
    doc.text(text, 14, yPos);
    yPos += 7;
  });
  yPos += 5; // Extra space before next section

  // 3. Loan Interest Rates (from LOAN_TYPES)
  doc.setFontSize(14);
  doc.text(t('dashboard.loanInterestRatesChart.title'), 14, yPos);
  yPos += 8;
  const loanTypesHeaders = [t('compareLoans.loanType'), t('compareLoans.interestRate')];
  const loanTypesBody = loanTypes.map(loan => [
    t(loan.nameKey),
    `${formatNumber(loan.interestRate)}%`
  ]);
  (doc as any).autoTable({
    startY: yPos,
    head: [loanTypesHeaders],
    body: loanTypesBody,
    theme: 'grid',
    styles: { fontSize: 9 },
    headStyles: { fillColor: [22, 160, 133] }, // Teal color for header
  });
  yPos = (doc as any).lastAutoTable.finalY + 10;


  // 4. Bank Loan Rates Table
  doc.setFontSize(14);
  doc.text(t('dashboard.bankLoanRates.title'), 14, yPos);
  yPos += 8;
  const bankLoanRatesHeaders = [
    t('dashboard.bankLoanRates.bankName'),
    t('dashboard.bankLoanRates.loanType'),
    t('dashboard.bankLoanRates.interestRate')
  ];
  const allBankLoanProducts = banksData.flatMap(bank =>
    bank.loanProducts.map(product => {
      const loanTypeDetails = loanTypes.find(lt => lt.id === product.loanTypeId);
      return {
        bankName: bank.name,
        loanTypeName: loanTypeDetails ? t(loanTypeDetails.nameKey) : product.loanTypeId,
        interestRate: product.interestRate,
      };
    })
  );
  const bankLoanRatesBody = allBankLoanProducts.map(product => [
    product.bankName,
    product.loanTypeName,
    `${formatNumber(product.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`
  ]);
  (doc as any).autoTable({
    startY: yPos,
    head: [bankLoanRatesHeaders],
    body: bankLoanRatesBody,
    theme: 'grid',
    styles: { fontSize: 9 },
    headStyles: { fillColor: [22, 160, 133] }, // Teal color for header
  });

  // Sanitize filename
  const filename = `${appName}_${dashboardTitle}_${summaryText}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

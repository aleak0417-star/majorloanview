// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { LoanMetric, LoanType, Bank } from '@/types';
import { calculateEMI } from './loanUtils';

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

    // 3. Key Rate Statistics
  const allBankLoanProducts = banksData.flatMap(bank =>
    bank.loanProducts.map(product => {
      const loanTypeDetails = loanTypes.find(lt => lt.id === product.loanTypeId);
      return {
        ...product,
        bankName: bank.name,
        loanTypeName: loanTypeDetails ? t(loanTypeDetails.nameKey) : product.loanTypeId,
      };
    })
  );

  if (allBankLoanProducts.length > 0) {
    doc.setFontSize(14);
    doc.text(t('dashboard.keyRateStatistics.title'), 14, yPos);
    yPos += 8;
    doc.setFontSize(10);

    const rates = allBankLoanProducts.map(p => p.interestRate);
    const averageRate = rates.reduce((acc, rate) => acc + rate, 0) / rates.length;
    const minRate = Math.min(...rates);
    const maxRate = Math.max(...rates);

    doc.text(`${t('dashboard.keyRateStatistics.overallMinRate')}: ${formatNumber(minRate, { minimumFractionDigits: 2 })}%`, 14, yPos);
    yPos += 7;
    doc.text(`${t('dashboard.keyRateStatistics.overallAvgRate')}: ${formatNumber(averageRate, { minimumFractionDigits: 2 })}%`, 14, yPos);
    yPos += 7;
    doc.text(`${t('dashboard.keyRateStatistics.overallMaxRate')}: ${formatNumber(maxRate, { minimumFractionDigits: 2 })}%`, 14, yPos);
    yPos += 10;
  }


  // 4. Loan Interest Rates (from LOAN_TYPES)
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

  // 5. EMI Examples Section
  doc.setFontSize(14);
  doc.text(t('pdf.emiExamples.title'), 14, yPos);
  yPos += 8;

  const emiHeaders = [
    t('compareLoans.loanType'),
    t('compareLoans.loanAmount'),
    t('compareLoans.loanTenure'),
    t('compareLoans.monthlyEMI').split(':')[0] // "Monthly EMI"
  ];

  const emiScenarios = [
    { typeId: 'home', amount: 3000000, tenure: 240 }, // 30 Lakhs, 20 years
    { typeId: 'home', amount: 5000000, tenure: 360 }, // 50 Lakhs, 30 years
    { typeId: 'personal', amount: 500000, tenure: 60 }, // 5 Lakhs, 5 years
    { typeId: 'vehicle', amount: 800000, tenure: 84 }, // 8 Lakhs, 7 years
  ];

  const emiBody = emiScenarios.map(scenario => {
    const loanType = loanTypes.find(lt => lt.id === scenario.typeId);
    if (!loanType) return [];
    const emi = calculateEMI(scenario.amount, loanType.interestRate, scenario.tenure);
    return [
      t(loanType.nameKey),
      formatNumber(scenario.amount, { style: 'currency', currency: 'INR' }),
      `${scenario.tenure} ${t('pdf.emiExamples.months')}`,
      formatNumber(emi, { style: 'currency', currency: 'INR' })
    ];
  }).filter(row => row.length > 0);

  (doc as any).autoTable({
    startY: yPos,
    head: [emiHeaders],
    body: emiBody,
    theme: 'striped',
    styles: { fontSize: 9 },
    headStyles: { fillColor: [41, 128, 185] }, // Blue color
  });
  yPos = (doc as any).lastAutoTable.finalY + 10;


  // 6. Bank Loan Rates Table
  doc.setFontSize(14);
  doc.text(t('dashboard.bankLoanRates.title'), 14, yPos);
  yPos += 8;
  const bankLoanRatesHeaders = [
    t('dashboard.bankLoanRates.bankName'),
    t('dashboard.bankLoanRates.loanType'),
    t('dashboard.bankLoanRates.interestRate')
  ];
  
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

// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { Bank, LoanMetric, LoanType } from '@/types';

interface SimpleReportData {
  metrics: LoanMetric[];
  loanTypes: LoanType[];
  banks: Bank[];
}

const PRIMARY_COLOR = '#008080'; // Deep Teal
const HEADER_COLOR = '#2F4F4F'; // Dark Slate Gray
const BORDER_COLOR = '#CCCCCC';

export const generateSimpleLoanReportPdf = (i18n: I18nContextType, data: SimpleReportData) => {
  const { t, formatNumber, formatDate } = i18n;
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  let finalY = 35; // Initial Y position after header

  // --- HELPER FUNCTIONS ---
  const addHeaderFooter = () => {
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        // Header
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor(PRIMARY_COLOR);
        doc.text(t('appName'), 15, 20);

        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text(`${t('pdf.reportGenerated')}: ${formatDate(new Date())}`, 195, 15, { align: 'right' });
        doc.text(`${t('pdf.page')} ${i} / ${pageCount}`, 195, 20, { align: 'right' });
        
        doc.setDrawColor(BORDER_COLOR);
        doc.line(15, 25, 195, 25);

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150);
        const footerText = `${t('footer.copyRight', { year: new Date().getFullYear().toString() })}`;
        doc.text(footerText, 105, 287, { align: 'center' });
    }
  };

  const addSectionTitle = (title: string, y: number) => {
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(HEADER_COLOR);
    doc.text(title, 15, y);
    return y + 8;
  };
  
  // --- SECTION 1: DASHBOARD SUMMARY ---
  finalY = addSectionTitle(t('pdf.dashboardSummary.title'), finalY);
  const metricsBody = data.metrics.map(metric => {
    const value = typeof metric.value === 'number' 
        ? formatNumber(metric.value, metric.currency ? { style: 'currency', currency: 'INR' } : {})
        : metric.value;
    const displayValue = metric.percentage ? `${value}%` : value;
    return [t(metric.labelKey), displayValue];
  });
  
  (doc as any).autoTable({
      startY: finalY,
      theme: 'grid',
      headStyles: { fillColor: PRIMARY_COLOR, textColor: 255 },
      head: [[t('pdf.dashboardSummary.metric'), t('pdf.dashboardSummary.value')]],
      body: metricsBody,
  });
  finalY = (doc as any).lastAutoTable.finalY + 15;

  // --- SECTION 2: INTEREST RATES ---
  finalY = addSectionTitle(t('nav.interestRates'), finalY);
  const ratesBody = data.loanTypes.map(lt => [t(lt.nameKey), `${formatNumber(lt.interestRate)}%`]);
  
  (doc as any).autoTable({
      startY: finalY,
      theme: 'striped',
      headStyles: { fillColor: PRIMARY_COLOR, textColor: 255 },
      head: [[t('interestRatesPage.loanCategory'), t('interestRatesPage.rate')]],
      body: ratesBody,
  });
  finalY = (doc as any).lastAutoTable.finalY + 15;

  // --- SECTION 3: BANK OFFERINGS ---
  finalY = addSectionTitle(t('pdf.bankOfferings.title'), finalY);
  const bankOfferingsBody = data.banks.flatMap(bank => 
    bank.loanProducts.map(product => {
        const loanType = data.loanTypes.find(lt => lt.id === product.loanTypeId);
        return [
            bank.name,
            loanType ? t(loanType.nameKey) : product.loanTypeId,
            `${formatNumber(product.interestRate, { minimumFractionDigits: 2 })}%`
        ];
    })
  );

  (doc as any).autoTable({
      startY: finalY,
      theme: 'striped',
      headStyles: { fillColor: PRIMARY_COLOR, textColor: 255 },
      head: [[
          t('dashboard.bankLoanRates.bankName'), 
          t('dashboard.bankLoanRates.loanType'), 
          t('dashboard.bankLoanRates.interestRate')
      ]],
      body: bankOfferingsBody,
      willDrawPage: (data: any) => {
        // Redraw title on new page
        if(data.pageNumber > 1 && data.cursor.y < 50) {
           addSectionTitle(t('pdf.bankOfferings.title'), 35);
           data.cursor.y = 43;
        }
      }
  });

  // --- FINALIZATION ---
  addHeaderFooter();
  
  const filename = `${t('appName')}_Report_${formatDate(new Date(), {year:'numeric', month:'2-digit', day:'2-digit'})}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
  doc.save(filename);
};

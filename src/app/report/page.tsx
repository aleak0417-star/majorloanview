// src/app/report/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf } from '@/lib/pdfUtils';
import type { LoanDetails } from '@/lib/loanUtils';
import { FileDown, DownloadCloud, AlertTriangle } from 'lucide-react';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const [loanData, setLoanData] = useState<(LoanDetails & { loanAmount: number; interestRate: number; loanTenureMonths: number; }) | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('loanReportData');
      if (savedData) {
        setLoanData(JSON.parse(savedData));
      }
    } catch (error) {
      console.error("Failed to load loan data from local storage:", error);
      setLoanData(null);
    } finally {
      setIsDataLoaded(true);
    }
  }, []);

  const handleDownloadPdf = () => {
    generateLoanReportPdf(i18n, loanData);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <FileDown className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('reportPage.title')}
        </h1>
      </div>

      <Card className="w-full max-w-xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle>{t('reportPage.generateTitle')}</CardTitle>
          <CardDescription>
            {t('reportPage.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-12">
          <DownloadCloud className="h-24 w-24 text-primary opacity-75" />
          
          {isDataLoaded && (
            <div className="text-center p-4 rounded-lg bg-secondary/70 max-w-md">
                {loanData ? (
                    <p className="text-sm text-secondary-foreground">{t('reportPage.infoText_v1')}</p>
                ) : (
                    <div className="flex items-center gap-2 text-sm text-secondary-foreground">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                        <p>{t('reportPage.infoText_v2')}</p>
                    </div>
                )}
            </div>
          )}

          <Button onClick={handleDownloadPdf} size="lg" className="shadow-md hover:shadow-lg transition-shadow">
            <DownloadCloud className="mr-2 h-5 w-5" />
            {loanData ? t('reportPage.downloadButton_v1') : t('reportPage.downloadButton_v2')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

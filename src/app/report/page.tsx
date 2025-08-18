// src/app/report/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf } from '@/lib/pdfUtils';
import type { LoanDetails } from '@/lib/loanUtils';
import type { DetailedApplicationData } from '@/types';
import { FileDown, DownloadCloud, AlertTriangle } from 'lucide-react';
import { DASHBOARD_METRICS, LOAN_TYPES, BANKS_DATA } from '@/constants/appConstants';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const [loanData, setLoanData] = useState<(LoanDetails & { loanAmount: number; interestRate: number; loanTenureMonths: number; }) | null>(null);
  const [applicationData, setApplicationData] = useState<DetailedApplicationData | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    try {
      // Load loan calculation data
      const savedLoanData = localStorage.getItem('loanReportData');
      if (savedLoanData) {
        setLoanData(JSON.parse(savedLoanData));
      }

      // Load the most recent application data
      const savedApplications: DetailedApplicationData[] = JSON.parse(localStorage.getItem('detailedApplications') || '[]');
      if (savedApplications.length > 0) {
        setApplicationData(savedApplications[savedApplications.length - 1]); // Get the last one
      }

    } catch (error) {
      console.error("Failed to load data from local storage:", error);
      setLoanData(null);
      setApplicationData(null);
    } finally {
      setIsDataLoaded(true);
    }
  }, []);

  const handleDownloadPdf = () => {
    generateLoanReportPdf(i18n, {
        metrics: DASHBOARD_METRICS,
        loanTypes: LOAN_TYPES,
        banks: BANKS_DATA,
        loanCalculation: loanData,
        application: applicationData
    });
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
            {t('reportPage.description_v2')}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-12">
          <DownloadCloud className="h-24 w-24 text-primary opacity-75" />
          
          {isDataLoaded && (
            <div className="text-center p-4 rounded-lg bg-secondary/70 max-w-md space-y-2">
                <p className="text-sm text-secondary-foreground">{t('reportPage.infoText_v4')}</p>
                {loanData ? (
                    <p className="text-sm text-secondary-foreground">{t('reportPage.infoText_v1')}</p>
                ) : (
                    <div className="flex items-center gap-2 text-sm text-secondary-foreground">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                        <p>{t('reportPage.infoText_v2')}</p>
                    </div>
                )}
                 {applicationData ? (
                    <p className="text-sm text-secondary-foreground">{t('reportPage.infoText_v3_application')}</p>
                ) : (
                     <p className="text-sm text-secondary-foreground">{t('reportPage.infoText_v3_no_application')}</p>
                )}
            </div>
          )}

          <Button onClick={handleDownloadPdf} size="lg" className="shadow-md hover:shadow-lg transition-shadow">
            <DownloadCloud className="mr-2 h-5 w-5" />
            {t('reportPage.downloadButton_v1')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

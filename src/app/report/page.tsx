// src/app/report/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf } from '@/lib/pdfUtils';
import type { DetailedApplicationData } from '@/types';
import { FileDown, DownloadCloud } from 'lucide-react';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const [detailedApplication, setDetailedApplication] = useState<DetailedApplicationData | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedDetailed: DetailedApplicationData[] = JSON.parse(localStorage.getItem('detailedApplications') || '[]');
      // Get the most recent application
      if (savedDetailed.length > 0) {
        setDetailedApplication(savedDetailed[savedDetailed.length - 1]);
      }
    } catch (error) {
      console.error("Failed to load data from local storage:", error);
      setDetailedApplication(null);
    } finally {
      setIsDataLoaded(true);
    }
  }, []);

  const handleDownloadPdf = () => {
    if (!isDataLoaded) return;
    generateLoanReportPdf(i18n, detailedApplication);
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
          
           <div className="text-center p-4 rounded-lg bg-secondary/70 max-w-md space-y-2">
              <p className="text-sm text-secondary-foreground">{t('pdf.report.infoText')}</p>
           </div>
          
          <Button onClick={handleDownloadPdf} size="lg" className="shadow-md hover:shadow-lg transition-shadow" disabled={!isDataLoaded}>
            <DownloadCloud className="mr-2 h-5 w-5" />
            {t('reportPage.downloadButton_v1')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

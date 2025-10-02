// src/app/report/page.tsx
"use client";

import { useState, useEffect, useMemo } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf, type LoanReportData } from '@/lib/pdfUtils';
import type { DetailedApplicationData, SimpleApplicationData, Bank } from '@/types';
import { FileDown, DownloadCloud, Loader2, AlertTriangle } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { LOAN_TYPES } from '@/constants/appConstants';
import { useFirestore, useUser, useCollection } from '@/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const db = useFirestore();
  const { isUserLoading: authLoading } = useUser();
  const [reportData, setReportData] = useState<LoanReportData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const banksCollectionRef = useMemo(() => {
    if (!db) return null;
    return collection(db, 'banks');
  }, [db]);

  const { data: banksData, isLoading: banksLoading, error: banksError } = useCollection<Bank>(banksCollectionRef as any);

  useEffect(() => {
    const loadLocalData = () => {
      try {
        const detailedApps: DetailedApplicationData[] = JSON.parse(localStorage.getItem('detailedApplications') || '[]');
        const simpleApps: SimpleApplicationData[] = JSON.parse(localStorage.getItem('simpleApplications') || '[]');
        const loanComparisonData = JSON.parse(localStorage.getItem('loanReportData') || 'null');
        
        setReportData({
          detailedApplication: detailedApps.length > 0 ? detailedApps[detailedApps.length - 1] : null,
          simpleApplication: simpleApps.length > 0 ? simpleApps[simpleApps.length - 1] : null,
          loanComparisonData: loanComparisonData,
          banksData: banksData || [],
          loanTypes: LOAN_TYPES,
        });

      } catch (error) {
        console.error("Failed to load local data for report:", error);
      }
    };
    
    if (!banksLoading) {
      loadLocalData();
    }

  }, [banksData, banksLoading]);

  const handleDownloadPdf = () => {
    if (!reportData) return;
    setIsGenerating(true);
    try {
      generateLoanReportPdf(i18n, reportData);
    } catch(e) {
      console.error("Failed to generate PDF", e);
    } finally {
      setIsGenerating(false);
    }
  };
  
  const isLoading = authLoading || banksLoading;

  if (isLoading) {
    return (
       <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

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
          {!db && !isLoading && (
            <Alert variant="destructive" className="max-w-md">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Live Data Disabled</AlertTitle>
              <AlertDescription>
                Firebase is not configured. The report will be generated using only locally saved application and calculation data.
              </AlertDescription>
            </Alert>
          )}

          <DownloadCloud className="h-24 w-24 text-primary opacity-75" />
          
           <div className="text-center p-4 rounded-lg bg-secondary/70 max-w-md space-y-2">
              <p className="text-sm text-secondary-foreground">{t('pdf.report.infoText')}</p>
           </div>
          
          <Button 
            onClick={handleDownloadPdf} 
            size="lg" 
            className="shadow-md hover:shadow-lg transition-shadow" 
            disabled={isGenerating || !reportData}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                {t('reportPage.loading')}
              </>
            ) : (
               <>
                <DownloadCloud className="mr-2 h-5 w-5" />
                {t('reportPage.downloadButton_v1')}
               </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
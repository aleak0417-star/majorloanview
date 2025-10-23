// src/app/report/page.tsx
"use client";

import { useState, useEffect, useMemo } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf, type LoanReportData } from '@/lib/pdfUtils';
import type { DetailedApplicationData, SimpleApplicationData, Bank, WithId } from '@/types';
import { FileDown, DownloadCloud, Loader2, AlertTriangle } from 'lucide-react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { LOAN_TYPES } from '@/constants/appConstants';
import { useFirestore, useCollection } from '@/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const db = useFirestore();
  const [reportData, setReportData] = useState<LoanReportData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllData = async () => {
      if (!db) {
        setIsLoading(false);
        setError("Firebase is not initialized.");
        return;
      }
      
      try {
        setIsLoading(true);

        // Fetch banks
        const banksSnapshot = await getDocs(collection(db, 'banks'));
        const banksData: Bank[] = banksSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WithId<Bank>));

        // Fetch latest detailed application
        const detailedQuery = query(collection(db, 'loanApplications'), orderBy('submissionDate', 'desc'), limit(1));
        const detailedSnapshot = await getDocs(detailedQuery);
        let latestApplication: DetailedApplicationData | SimpleApplicationData | null = null;
        if (!detailedSnapshot.empty) {
          latestApplication = detailedSnapshot.docs[0].data() as DetailedApplicationData | SimpleApplicationData;
        }

        // Get comparison data from localStorage
        const loanComparisonData = JSON.parse(localStorage.getItem('loanReportData') || 'null');

        setReportData({
          // Separate applications based on type for the PDF utility
          detailedApplication: latestApplication?.applicationType === 'detailed' ? latestApplication : null,
          simpleApplication: latestApplication?.applicationType === 'simple' ? latestApplication : null,
          loanComparisonData: loanComparisonData,
          banksData: banksData,
          loanTypes: LOAN_TYPES,
        });

      } catch (err: any) {
        console.error("Failed to load data for report:", err);
        setError(err.message || "An unknown error occurred while fetching data.");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAllData();

  }, [db]);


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
          {error && (
            <Alert variant="destructive" className="max-w-md">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error Loading Data</AlertTitle>
              <AlertDescription>
                {error}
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
            disabled={isGenerating || !reportData || !!error}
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


// src/app/page.tsx
"use client";

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { FilteredBankLoanProduct, Bank } from '@/types';
import { CollapsibleControls } from '@/components/dashboard/CollapsibleControls';
import { KeyRateStats } from '@/components/dashboard/KeyRateStats';
import { BankRatesComparisonChart } from '@/components/dashboard/BankRatesComparisonChart';
import { Building, Loader2, Download, AlertTriangle, Sparkles, Banknote } from 'lucide-react';
import { LoanInterestRatesChart } from '@/components/dashboard/LoanInterestRatesChart';
import { BankLoanRatesTable } from '@/components/dashboard/BankLoanRatesTable';
import { exportDataToCsv } from '@/lib/exportUtils';
import { collection } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AiLoanAdvisor } from '@/components/dashboard/AiLoanAdvisor';
import { RecentApplications } from '@/components/dashboard/RecentApplications';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


export default function DashboardPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const router = useRouter();
  const db = useFirestore();
  const [user, userLoading, userError] = useAuthState(auth);
  
  const banksCollectionRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'banks');
  }, [db]);

  const { data: banksData, isLoading: banksLoading, error: banksError } = useCollection<Bank>(banksCollectionRef);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBank, setSelectedBank] = useState('all');
  const [selectedLoanType, setSelectedLoanType] = useState('all');
  const [selectedBankCategory, setSelectedBankCategory] = useState('all');
  const [minRate, setMinRate] = useState('');
  const [maxRate, setMaxRate] = useState('');
  
  const allBankLoanProducts = useMemo((): FilteredBankLoanProduct[] => {
    if (!banksData) return [];
    return banksData.flatMap(bank => 
      (bank.loanProducts || []).map(product => {
        const loanTypeDetails = LOAN_TYPES.find(lt => lt.id === product.loanTypeId);
        return {
          ...product,
          bankId: bank.id,
          bankName: bank.name,
          bankLogoUrl: bank.logoUrl,
          bankCategory: bank.bankCategory,
          loanTypeNameKey: loanTypeDetails?.nameKey || product.loanTypeId,
          loanTypeDescriptionKey: loanTypeDetails?.descriptionKey || '',
          loanTypeIcon: loanTypeDetails?.icon,
          minTenure: loanTypeDetails?.minTenure || 0,
          maxTenure: loanTypeDetails?.maxTenure || 0,
          maxAmount: loanTypeDetails?.maxAmount || 0,
          typicalProcessingFeeKey: loanTypeDetails?.typicalProcessingFeeKey,
        };
      })
    );
  }, [banksData]);

  const filteredLoanProducts = useMemo(() => {
    return allBankLoanProducts.filter(product => {
      const bankNameMatch = product.bankName.toLowerCase().includes(searchTerm.toLowerCase());
      const loanTypeNameMatch = t(product.loanTypeNameKey).toLowerCase().includes(searchTerm.toLowerCase());
      const searchMatch = searchTerm === '' || bankNameMatch || loanTypeNameMatch;

      const bankFilterMatch = selectedBank === 'all' || product.bankId === selectedBank;
      const loanTypeFilterMatch = selectedLoanType === 'all' || product.loanTypeId === selectedLoanType;
      const bankCategoryFilterMatch = selectedBankCategory === 'all' || product.bankCategory === selectedBankCategory;
      
      const minRateFilter = minRate === '' || product.interestRate >= parseFloat(minRate);
      const maxRateFilter = maxRate === '' || product.interestRate <= parseFloat(maxRate);

      return searchMatch && bankFilterMatch && loanTypeFilterMatch && bankCategoryFilterMatch && minRateFilter && maxRateFilter;
    });
  }, [allBankLoanProducts, searchTerm, selectedBank, selectedLoanType, selectedBankCategory, minRate, maxRate, t]);

  const handleDownloadCsv = useCallback(() => {
    const filename = t('appName') + '_' + t('dashboard.bankLoanRates.title');
    exportDataToCsv(filteredLoanProducts, filename.replace(/\s+/g, '_'), i18n);
  }, [filteredLoanProducts, t, i18n]);

  if (userLoading || banksLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg text-muted-foreground">{t('dashboard.loadingData')}</p>
      </div>
    );
  }
  
  if (banksError || userError) {
    const error = banksError || userError;
    return (
       <div className="flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
        <Card className="w-full max-w-lg shadow-xl border-destructive">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                    Firebase Connection Error
                </CardTitle>
                <CardDescription>Live data feed is unavailable.</CardDescription>
            </CardHeader>
            <CardContent>
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Action Required: Permissions Error</AlertTitle>
                    <AlertDescription>
                        <p>There was an issue connecting to the database. This is likely due to Firestore Security Rules denying access.</p>
                        <p className="mt-2 text-xs"><strong>Error:</strong> {error?.message}</p>
                    </AlertDescription>
                </Alert>
                 <div className="mt-4 p-4 bg-muted rounded-md text-xs">
                    <h4 className="font-semibold mb-2">How to Fix</h4>
                    <p>
                        1. Go to the Firestore Rules tab in your Firebase Console.
                        <br />
                        2. Ensure your rules allow authenticated users to `read` collections.
                        <br />
                        3. A sample rule could be: `match /{'databases/{database}/documents'} {'{ match /{document=**} { allow read: if request.auth != null; } }'}`
                    </p>
                </div>
            </CardContent>
        </Card>
      </div>
    )
  }
  
  if (!user && !userLoading) {
    router.push('/login');
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Building className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {t('dashboard.title')}
          </h1>
        </div>
      </div>
      
      <Tabs defaultValue="offerings" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="offerings">
            <Banknote className="mr-2 h-4 w-4" />
            {t('dashboard.tabs.loanOfferings')}
          </TabsTrigger>
          <TabsTrigger value="ai-advisor">
            <Sparkles className="mr-2 h-4 w-4" />
            {t('dashboard.tabs.aiLoanAdvisor')}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="offerings" className="mt-6 space-y-6">
            <div className="flex justify-end">
              <Button onClick={handleDownloadCsv} variant="outline" disabled={filteredLoanProducts.length === 0}>
                  <Download className="mr-2 h-4 w-4" />
                  {t('dashboard.bankLoanRates.downloadCsv')}
              </Button>
            </div>
            <CollapsibleControls
                banks={banksData || []}
                loanTypes={LOAN_TYPES}
                searchTerm={searchTerm}
                onSearchTermChange={setSearchTerm}
                selectedBank={selectedBank}
                onSelectedBankChange={setSelectedBank}
                selectedLoanType={selectedLoanType}
                onSelectedLoanTypeChange={setSelectedLoanType}
                selectedBankCategory={selectedBankCategory}
                onSelectedBankCategoryChange={setSelectedBankCategory}
                minRate={minRate}
                onMinRateChange={setMinRate}
                maxRate={maxRate}
                onMaxRateChange={setMaxRate}
            />
            <KeyRateStats filteredLoanProducts={filteredLoanProducts} allLoanTypes={LOAN_TYPES} />
            <BankLoanRatesTable banksLoanProducts={filteredLoanProducts} />
            <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                <BankRatesComparisonChart filteredLoanProducts={filteredLoanProducts} allLoanTypes={LOAN_TYPES} />
                <RecentApplications />
            </section>
            <section>
                <LoanInterestRatesChart />
            </section>
        </TabsContent>
        <TabsContent value="ai-advisor" className="mt-6">
            <AiLoanAdvisor />
        </TabsContent>
      </Tabs>
    </div>
  );
}

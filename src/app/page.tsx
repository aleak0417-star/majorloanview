// src/app/page.tsx
"use client";

import React, { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { FilteredBankLoanProduct, Bank, BankLoanProduct } from '@/types';
import { CollapsibleControls } from '@/components/dashboard/CollapsibleControls';
import { BankShowcase } from '@/components/dashboard/BankShowcase';
import { Building, Loader2, Download } from 'lucide-react';
import { LoanInterestRatesChart } from '@/components/dashboard/LoanInterestRatesChart';
import { LoanProductsTable } from '@/components/dashboard/LoanProductsTable';
import { exportDataToCsv } from '@/lib/exportUtils';
import { collection, query, where, QueryConstraint } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AiLoanAdvisor } from '@/components/dashboard/AiLoanAdvisor';
import { RecentApplications } from '@/components/dashboard/RecentApplications';
import { BankRatesComparisonChart } from '@/components/dashboard/BankRatesComparisonChart';
import { LoanTypesSummary } from '@/components/dashboard/LoanTypesSummary';

export default function DashboardPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const router = useRouter();
  const db = useFirestore();
  const [user, userLoading] = useAuthState(auth);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBank, setSelectedBank] = useState('all');
  const [selectedLoanType, setSelectedLoanType] = useState('all');
  const [selectedBankCategory, setSelectedBankCategory] = useState('all');
  const [minRate, setMinRate] = useState('');
  const [maxRate, setMaxRate] = useState('');
  
  const banksQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'banks');
  }, [db]);

  const { data: banksData, isLoading: banksLoading, error: banksError } = useCollection<Bank>(banksQuery);

  const productsQuery = useMemoFirebase(() => {
    if (!db) return null;
    
    // We will query the 'banks' collection and extract products client-side for simplicity with the current data structure.
    // A more scalable approach would be a separate top-level 'loanProducts' collection.
    return collection(db, 'banks');

  }, [db]);

  const { data: rawBanksDataForProducts, isLoading: productsLoading } = useCollection<Bank>(productsQuery);

  const allLoanProducts = useMemo((): (BankLoanProduct & { bankId: string, bankName: string, bankCategory: string, bankLogoUrl?: string })[] => {
    if (!rawBanksDataForProducts) return [];
    return rawBanksDataForProducts.flatMap(bank =>
      bank.loanProducts.map(product => ({
        ...product,
        bankId: bank.id,
        bankName: bank.name,
        bankCategory: bank.bankCategory,
        bankLogoUrl: bank.logoUrl
      }))
    );
  }, [rawBanksDataForProducts]);


  const filteredLoanProducts = useMemo((): FilteredBankLoanProduct[] => {
    if (!allLoanProducts) return [];

    let products = allLoanProducts;

    // Apply server-side style filters
    if (selectedBank !== 'all') {
      products = products.filter(p => p.bankId === selectedBank);
    }
    if (selectedLoanType !== 'all') {
      products = products.filter(p => p.loanTypeId === selectedLoanType);
    }
    if (selectedBankCategory !== 'all') {
        products = products.filter(p => p.bankCategory === selectedBankCategory);
    }
    if (minRate) {
        products = products.filter(p => p.interestRate >= parseFloat(minRate));
    }
    if (maxRate) {
        products = products.filter(p => p.interestRate <= parseFloat(maxRate));
    }

    const mappedProducts = products.map(product => {
      const loanTypeDetails = LOAN_TYPES.find(lt => lt.id === product.loanTypeId);
      return {
        ...product,
        loanTypeNameKey: loanTypeDetails?.nameKey || product.loanTypeId,
        loanTypeDescriptionKey: loanTypeDetails?.descriptionKey || '',
        loanTypeIcon: loanTypeDetails?.icon,
        minTenure: loanTypeDetails?.minTenure || 0,
        maxTenure: loanTypeDetails?.maxTenure || 0,
        maxAmount: loanTypeDetails?.maxAmount || 0,
        processingFee: product.processingFee || 0,
      };
    });

    if (searchTerm === '') return mappedProducts;

    return mappedProducts.filter(product => {
      const bankNameMatch = product.bankName.toLowerCase().includes(searchTerm.toLowerCase());
      const loanTypeNameMatch = t(product.loanTypeNameKey).toLowerCase().includes(searchTerm.toLowerCase());
      return bankNameMatch || loanTypeNameMatch;
    });

  }, [allLoanProducts, selectedBank, selectedLoanType, selectedBankCategory, minRate, maxRate, searchTerm, t]);

  const handleDownloadCsv = useCallback(() => {
    const filename = t('appName') + '_' + t('dashboard.bankLoanRates.title');
    exportDataToCsv(filteredLoanProducts, filename.replace(/\s+/g, '_'), i18n);
  }, [filteredLoanProducts, t, i18n]);

   React.useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const isLoading = userLoading || banksLoading || productsLoading;
  const error = banksError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg text-muted-foreground">{t('dashboard.loadingData')}</p>
      </div>
    );
  }
  
  if (error) {
    return (
       <div className="flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
        <Card className="w-full max-w-lg shadow-xl border-destructive">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    Firebase Connection Error
                </CardTitle>
                <CardDescription>Live data feed is unavailable.</CardDescription>
            </CardHeader>
            <CardContent>
                <Alert variant="destructive">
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

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Building className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {t('dashboard.title')}
          </h1>
        </div>
         <div className="flex justify-end">
          <Button onClick={handleDownloadCsv} variant="outline" disabled={filteredLoanProducts.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              {t('dashboard.bankLoanRates.downloadCsv')}
          </Button>
        </div>
      </div>
      
      <LoanTypesSummary />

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
      
      <BankShowcase banks={banksData || []} />
      
      <LoanProductsTable loanProducts={filteredLoanProducts} />
      
      <div className="space-y-6 pt-8">
        <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            <BankRatesComparisonChart filteredLoanProducts={filteredLoanProducts} allLoanTypes={LOAN_TYPES} />
            <RecentApplications />
        </section>
        <section>
            <LoanInterestRatesChart />
        </section>
        <section>
            <AiLoanAdvisor />
        </section>
      </div>
    </div>
  );
}

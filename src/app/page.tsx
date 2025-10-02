
// src/app/page.tsx
"use client";

import { useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { FilteredBankLoanProduct, Bank, SimpleApplicationData, DetailedApplicationData, WithId } from '@/types';
import { CollapsibleControls } from '@/components/dashboard/CollapsibleControls';
import { KeyRateStats } from '@/components/dashboard/KeyRateStats';
import { BankRatesComparisonChart } from '@/components/dashboard/BankRatesComparisonChart';
import { Building, Loader2, Download, AlertTriangle, List, Badge } from 'lucide-react';
import { LoanInterestRatesChart } from '@/components/dashboard/LoanInterestRatesChart';
import { BankLoanRatesTable } from '@/components/dashboard/BankLoanRatesTable';
import { exportDataToCsv } from '@/lib/exportUtils';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AiLoanAdvisor } from '@/components/dashboard/AiLoanAdvisor';
import ClientOnly from '@/components/shared/ClientOnly';

type AnyApplicationData = SimpleApplicationData | DetailedApplicationData;

const RecentApplications = () => {
    const { t, formatDate } = useI18n();
    const { user } = useUser();
    const db = useFirestore();

    const recentApplicationsQuery = useMemoFirebase(() => {
        if (!db || !user) return null;
        return query(
            collection(db, 'users', user.uid, 'loanApplications'),
            orderBy('submissionDate', 'desc'),
            limit(3)
        );
    }, [db, user]);

    const { data: recentApplications, isLoading, error } = useCollection<AnyApplicationData>(recentApplicationsQuery);
    
    const getLoanTypeName = (app: AnyApplicationData) => {
        let loanTypeId: string;
        if (app.applicationType === 'simple') {
            loanTypeId = app.loanType;
        } else {
            loanTypeId = app.loanRequirement.loanType;
        }
        
        const loanType = LOAN_TYPES.find(lt => lt.id.toLowerCase() === loanTypeId?.toLowerCase() || t(lt.nameKey).toLowerCase() === loanTypeId?.toLowerCase());
        
        return loanType ? t(loanType.nameKey) : loanTypeId || "Unknown Loan";
    }

    const getApplicantName = (app: AnyApplicationData) => {
        if (app.applicationType === 'simple' && app.personalDetails) {
            return app.personalDetails.fullName;
        }
        if (app.applicationType === 'detailed' && app.personalDetails) {
            return app.personalDetails.fullName;
        }
        return 'Unnamed Application';
    };

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <List className="h-6 w-6 text-primary" />
                    <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
                </div>
                <CardDescription>{t('dashboard.recentActivityDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && <div className="flex justify-center items-center h-24"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}
                {error && <p className="text-sm text-destructive">{t('dashboard.recentActivityError')}</p>}
                {!isLoading && (!recentApplications || recentApplications.length === 0) && (
                    <p className="text-sm text-muted-foreground">{t('dashboard.noRecentActivity')}</p>
                )}
                {recentApplications && recentApplications.length > 0 && (
                    <ul className="space-y-4">
                        {recentApplications.map(app => (
                            <li key={app.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                                <div className="space-y-1">
                                    <p className="font-medium text-foreground">{getApplicantName(app)}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {getLoanTypeName(app)} - {app.submissionDate ? formatDate(new Date(app.submissionDate), {day: '2-digit', month: 'short', year: 'numeric'}) : ''}
                                    </p>
                                </div>
                                {app.status && <Badge variant={app.status === 'approved' ? 'default': 'secondary' } className="capitalize">{t('applicationStatus.'+app.status, {defaultValue: app.status})}</Badge>}
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    )
}

export default function DashboardPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const db = useFirestore();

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
  
  const loading = isUserLoading || (user && banksLoading);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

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

  if (loading || (!user && !isUserLoading)) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg text-muted-foreground">{t('dashboard.loadingData')}</p>
      </div>
    );
  }
  
  if (banksError) {
    return (
       <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
              <Card className="w-full max-w-lg shadow-xl">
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
                          <AlertTitle>Action Required</AlertTitle>
                          <AlertDescription>
                              {banksError ? "There was an issue connecting to the database. Please check your Firestore Security Rules to ensure the 'banks' collection is readable." : "Could not connect to the database. Please check your configuration and security rules." }
                          </AlertDescription>
                      </Alert>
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
      
      <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
         <AiLoanAdvisor />
         <BankRatesComparisonChart filteredLoanProducts={filteredLoanProducts} allLoanTypes={LOAN_TYPES} />
         <ClientOnly>
            <RecentApplications />
         </ClientOnly>
      </section>

      <section>
        <LoanInterestRatesChart />
      </section>
    </div>
  );
}

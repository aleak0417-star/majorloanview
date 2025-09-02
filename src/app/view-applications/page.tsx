// src/app/view-applications/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useI18n } from '@/hooks/useI18n';
import type { DetailedApplicationData, SimpleApplicationData } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSearch, Loader2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DetailRow = ({ label, value }: { label: string; value: string | undefined | null }) => (
  <div className="grid grid-cols-2 gap-2 text-sm">
    <dt className="font-medium text-muted-foreground">{label}:</dt>
    <dd className="text-foreground break-words">{value || 'N/A'}</dd>
  </div>
);

const DetailedApplicationCard = ({ application, index, onDelete }: { application: DetailedApplicationData; index: number; onDelete: (index: number) => void; }) => {
  const { t, formatDate } = useI18n();
  const { personalDetails, loanRequirement, submissionDate } = application;
  const allSections = Object.entries(application).filter(([key]) => key !== 'submissionDate');

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{personalDetails.fullName || `Application ${index + 1}`}</CardTitle>
        <CardDescription>
          {t('viewApplications.purpose')}: {loanRequirement.purpose || 'N/A'} | {t('viewApplications.submittedOn')}: {formatDate(new Date(submissionDate))}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {allSections.map(([sectionKey, sectionValue]) => {
            const fields = Object.entries(sectionValue);
            if (fields.length === 0) return null;

            return (
              <AccordionItem value={sectionKey} key={sectionKey}>
                <AccordionTrigger>{t(`applicationForm.sections.${sectionKey}.title`)}</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 p-4 bg-secondary/50 rounded-md">
                    {fields.map(([fieldKey, fieldValue]) => (
                      <DetailRow
                        key={fieldKey}
                        label={t(`applicationForm.sections.${sectionKey}.${fieldKey}`)}
                        value={String(fieldValue)}
                      />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
       <CardFooter className="flex justify-end border-t pt-4">
          <Button variant="destructive" size="sm" onClick={() => onDelete(index)}>
            {t('viewApplications.delete')}
          </Button>
        </CardFooter>
    </Card>
  );
};

const SimpleApplicationCard = ({ application, index, onDelete }: { application: SimpleApplicationData; index: number; onDelete: (index: number) => void; }) => {
  const { t, formatDate, formatNumber } = useI18n();
  const { personalDetails, incomeDetails, submissionDate, loanType } = application;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{personalDetails.fullName || `Application ${index + 1}`}</CardTitle>
        <CardDescription>
           {t('compareLoans.loanType')}: {loanType} | {t('viewApplications.submittedOn')}: {formatDate(new Date(submissionDate))}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 p-4">
          <DetailRow label={t('loanApplication.personalDetailsForm.fullName')} value={personalDetails.fullName} />
          <DetailRow label={t('loanApplication.personalDetailsForm.email')} value={personalDetails.email} />
          <DetailRow label={t('loanApplication.personalDetailsForm.phone')} value={personalDetails.phone} />
          <DetailRow label={t('loanApplication.incomeDetailsForm.monthlyIncome')} value={formatNumber(incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' })} />
          <DetailRow label={t('loanApplication.incomeDetailsForm.employmentStatus')} value={incomeDetails.employmentStatus} />
      </CardContent>
       <CardFooter className="flex justify-end border-t pt-4">
          <Button variant="destructive" size="sm" onClick={() => onDelete(index)}>
            {t('viewApplications.delete')}
          </Button>
        </CardFooter>
    </Card>
  );
};


export default function ViewApplicationsPage() {
  const { t } = useI18n();
  const { user, loading } = useAuth();
  const router = useRouter();
  const [detailedApplications, setDetailedApplications] = useState<DetailedApplicationData[]>([]);
  const [simpleApplications, setSimpleApplications] = useState<SimpleApplicationData[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    // Only run this effect if the user is logged in
    if (user) {
        try {
        const savedDetailed = JSON.parse(localStorage.getItem('detailedApplications') || '[]');
        setDetailedApplications(savedDetailed);
        const savedSimple = JSON.parse(localStorage.getItem('simpleApplications') || '[]');
        setSimpleApplications(savedSimple);
        } catch (error) {
        console.error("Failed to load applications from local storage:", error);
        setDetailedApplications([]);
        setSimpleApplications([]);
        }
    }
  }, [user]); // Rerun when user state changes

  const handleDeleteDetailed = (indexToDelete: number) => {
    const updated = detailedApplications.filter((_, index) => index !== indexToDelete);
    setDetailedApplications(updated);
    localStorage.setItem('detailedApplications', JSON.stringify(updated));
  };
  
  const handleDeleteSimple = (indexToDelete: number) => {
    const updated = simpleApplications.filter((_, index) => index !== indexToDelete);
    setSimpleApplications(updated);
    localStorage.setItem('simpleApplications', JSON.stringify(updated));
  };
  
   const handleClearAll = (type: 'simple' | 'detailed') => {
      if (window.confirm(t('viewApplications.confirmClearAll'))) {
        if (type === 'simple') {
            setSimpleApplications([]);
            localStorage.removeItem('simpleApplications');
        } else {
            setDetailedApplications([]);
            localStorage.removeItem('detailedApplications');
        }
      }
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
       <div className="flex items-center gap-2">
            <FileSearch className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {t('nav.viewApplications')}
            </h1>
        </div>
      <Tabs defaultValue="simple" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="simple">{t('viewApplications.simpleApplications')}</TabsTrigger>
          <TabsTrigger value="detailed">{t('viewApplications.detailedApplications')}</TabsTrigger>
        </TabsList>
        <TabsContent value="simple">
            <div className="flex justify-end my-4">
                {simpleApplications.length > 0 && (
                    <Button variant="outline" onClick={() => handleClearAll('simple')}>
                        {t('viewApplications.clearAll')}
                    </Button>
                )}
            </div>
            {simpleApplications.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
                {simpleApplications.map((app, index) => (
                    <SimpleApplicationCard key={index} application={app} index={index} onDelete={handleDeleteSimple} />
                ))}
                </div>
            ) : (
                <Card className="shadow-lg">
                <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                    <FileSearch className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">{t('viewApplications.noApplicationsTitle')}</h3>
                    <p className="text-muted-foreground mt-2">{t('viewApplications.noSimpleApplicationsDesc')}</p>
                </CardContent>
                </Card>
            )}
        </TabsContent>
        <TabsContent value="detailed">
             <div className="flex justify-end my-4">
                {detailedApplications.length > 0 && (
                    <Button variant="outline" onClick={() => handleClearAll('detailed')}>
                        {t('viewApplications.clearAll')}
                    </Button>
                )}
            </div>
            {detailedApplications.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
                {detailedApplications.map((app, index) => (
                    <DetailedApplicationCard key={index} application={app} index={index} onDelete={handleDeleteDetailed} />
                ))}
                </div>
            ) : (
                <Card className="shadow-lg">
                <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                    <FileSearch className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">{t('viewApplications.noApplicationsTitle')}</h3>
                    <p className="text-muted-foreground mt-2">{t('viewApplications.noApplicationsDesc')}</p>
                </CardContent>
                </Card>
            )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

// src/app/view-applications/page.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import type { ComprehensiveApplicationData, SimpleApplicationData, WithId } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSearch, Loader2, AlertTriangle, Trash2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { LOAN_TYPES } from '@/constants/appConstants';

const DetailRow = ({ label, value }: { label: string; value: string | number | undefined | null }) => (
  <div className="grid grid-cols-2 gap-2 text-sm">
    <dt className="font-medium text-muted-foreground">{label}:</dt>
    <dd className="text-foreground break-words">{value || 'N/A'}</dd>
  </div>
);

const ComprehensiveApplicationCard = ({ application }: { application: WithId<ComprehensiveApplicationData>}) => {
  const { t, formatDate } = useI18n();
  const { personalDetails, loanRequirement, submissionDate } = application;
  const allSections = Object.entries(application).filter(([key]) => !['id', 'submissionDate', 'status', 'applicationType'].includes(key));
  const loanType = LOAN_TYPES.find(lt => lt.id === loanRequirement.loanType);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{personalDetails.fullName || `Application ${application.id}`}</CardTitle>
        <CardDescription>
          {t('viewApplications.purpose')}: {loanRequirement.purpose || 'N/A'} | {t('viewApplications.submittedOn')}: {formatDate(new Date(submissionDate))}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {allSections.map(([sectionKey, sectionValue]) => {
            if (typeof sectionValue !== 'object' || sectionValue === null) return null;
            const fields = Object.entries(sectionValue);
            if (fields.length === 0) return null;

            return (
              <AccordionItem value={sectionKey} key={sectionKey}>
                <AccordionTrigger>{t(`applicationForm.sections.${sectionKey}.title`)}</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 p-4 bg-secondary/50 rounded-md">
                    {fields.map(([fieldKey, fieldValue]) => {
                       let displayValue = String(fieldValue);
                       if (sectionKey === 'loanRequirement' && fieldKey === 'loanType') {
                           displayValue = loanType ? t(loanType.nameKey) : String(fieldValue);
                       }
                      return (
                        <DetailRow
                            key={fieldKey}
                            label={t(`applicationForm.sections.${sectionKey}.${fieldKey}`)}
                            value={displayValue}
                        />
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
};

const SimpleApplicationCard = ({ application }: { application: WithId<SimpleApplicationData> }) => {
  const { t, formatDate, formatNumber } = useI18n();
  const { personalDetails, incomeDetails, submissionDate, loanType: loanTypeId } = application;
  const loanType = LOAN_TYPES.find(lt => lt.id === loanTypeId);
  const loanTypeName = loanType ? t(loanType.nameKey) : loanTypeId;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{personalDetails?.fullName || `Application ${application.id}`}</CardTitle>
        <CardDescription>
           {t('compareLoans.loanType')}: {loanTypeName} | {t('viewApplications.submittedOn')}: {formatDate(new Date(submissionDate))}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 p-4">
          <DetailRow label={t('loanApplication.personalDetailsForm.fullName')} value={personalDetails?.fullName} />
          <DetailRow label={t('loanApplication.personalDetailsForm.email')} value={personalDetails?.email} />
          <DetailRow label={t('loanApplication.personalDetailsForm.phone')} value={personalDetails?.phone} />
          <DetailRow label={t('loanApplication.incomeDetailsForm.monthlyIncome')} value={incomeDetails?.monthlyIncome ? formatNumber(incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' }) : 'N/A'} />
          <DetailRow label={t('loanApplication.incomeDetailsForm.employmentStatus')} value={t(`loanApplication.incomeDetailsForm.${incomeDetails?.employmentStatus.toLowerCase().replace('-', '')}`)} />
      </CardContent>
    </Card>
  );
};


export default function ViewApplicationsPage() {
  const { t } = useI18n();
  const db = useFirestore();
  const { toast } = useToast();

  const applicationsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'loanApplications');
  }, [db]);

  const { data: applications, isLoading, error } = useCollection<SimpleApplicationData | ComprehensiveApplicationData>(applicationsQuery);

  const simpleApplications = applications?.filter(app => app.applicationType === 'simple') as WithId<SimpleApplicationData>[] | undefined;
  const comprehensiveApplications = applications?.filter(app => app.applicationType === 'comprehensive') as WithId<ComprehensiveApplicationData>[] | undefined;
  
  const handleClearAll = async () => {
    if (!db || !applications || applications.length === 0) return;

    if (window.confirm(t('viewApplications.confirmClearAll'))) {
        const batch = writeBatch(db);
        applications.forEach(app => {
            const docRef = doc(db, 'loanApplications', app.id);
            batch.delete(docRef);
        });
        try {
            await batch.commit();
            toast({ title: "Success", description: "All applications have been deleted." });
        } catch (e) {
            toast({ title: "Error", description: "Could not delete applications.", variant: 'destructive' });
        }
    }
  };

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between gap-2">
            <div className='flex items-center gap-2'>
              <FileSearch className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                {t('nav.viewApplications')}
              </h1>
            </div>
             {applications && applications.length > 0 && (
                <Button variant="outline" onClick={handleClearAll}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t('viewApplications.clearAll')}
                </Button>
            )}
        </div>

      {isLoading && (
         <div className="flex items-center justify-center min-h-[300px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
         </div>
      )}

      {error && (
        <Card className="shadow-lg">
            <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                <AlertTriangle className="h-16 w-16 text-destructive mb-4" />
                <h3 className="text-xl font-semibold">{t('viewApplications.errorTitle')}</h3>
                <p className="text-muted-foreground mt-2">{error.message}</p>
            </CardContent>
        </Card>
      )}

      {!isLoading && !error && (
        <Tabs defaultValue="simple" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="simple">{t('viewApplications.simpleApplications')}</TabsTrigger>
            <TabsTrigger value="detailed">{t('viewApplications.detailedApplications')}</TabsTrigger>
            </TabsList>
            <TabsContent value="simple">
                {simpleApplications && simpleApplications.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1 mt-6">
                    {simpleApplications.map((app) => (
                        <SimpleApplicationCard key={app.id} application={app} />
                    ))}
                    </div>
                ) : (
                    <Card className="shadow-lg mt-6">
                    <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                        <FileSearch className="h-16 w-16 text-muted-foreground mb-4" />
                        <h3 className="text-xl font-semibold">{t('viewApplications.noApplicationsTitle')}</h3>
                        <p className="text-muted-foreground mt-2">{t('viewApplications.noSimpleApplicationsDesc')}</p>
                    </CardContent>
                    </Card>
                )}
            </TabsContent>
            <TabsContent value="detailed">
                {comprehensiveApplications && comprehensiveApplications.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1 mt-6">
                    {comprehensiveApplications.map((app) => (
                        <ComprehensiveApplicationCard key={app.id} application={app} />
                    ))}
                    </div>
                ) : (
                    <Card className="shadow-lg mt-6">
                    <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                        <FileSearch className="h-16 w-16 text-muted-foreground mb-4" />
                        <h3 className="text-xl font-semibold">{t('viewApplications.noApplicationsTitle')}</h3>
                        <p className="text-muted-foreground mt-2">{t('viewApplications.noApplicationsDesc')}</p>
                    </CardContent>
                    </Card>
                )}
            </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

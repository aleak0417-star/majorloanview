// src/app/view-applications/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import type { DetailedApplicationData } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSearch } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const DetailRow = ({ label, value }: { label: string; value: string | undefined }) => (
  <div className="grid grid-cols-2 gap-2 text-sm">
    <dt className="font-medium text-muted-foreground">{label}:</dt>
    <dd className="text-foreground">{value || 'N/A'}</dd>
  </div>
);

const ApplicationCard = ({ application, index, onDelete }: { application: DetailedApplicationData; index: number; onDelete: (index: number) => void; }) => {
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

export default function ViewApplicationsPage() {
  const { t } = useI18n();
  const [applications, setApplications] = useState<DetailedApplicationData[]>([]);

  useEffect(() => {
    try {
      const savedApplications = JSON.parse(localStorage.getItem('detailedApplications') || '[]');
      setApplications(savedApplications);
    } catch (error) {
      console.error("Failed to load applications from local storage:", error);
      setApplications([]);
    }
  }, []);

  const handleDelete = (indexToDelete: number) => {
    const updatedApplications = applications.filter((_, index) => index !== indexToDelete);
    setApplications(updatedApplications);
    localStorage.setItem('detailedApplications', JSON.stringify(updatedApplications));
  };
  
   const handleClearAll = () => {
    if (window.confirm(t('viewApplications.confirmClearAll'))) {
      setApplications([]);
      localStorage.removeItem('detailedApplications');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
            <FileSearch className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {t('nav.viewApplications')}
            </h1>
        </div>
         {applications.length > 0 && (
            <Button variant="outline" onClick={handleClearAll}>
                {t('viewApplications.clearAll')}
            </Button>
        )}
      </div>

      {applications.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          {applications.map((app, index) => (
            <ApplicationCard key={index} application={app} index={index} onDelete={handleDelete} />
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
    </div>
  );
}

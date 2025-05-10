// src/app/report/page.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { DASHBOARD_METRICS, BANKS_DATA, LOAN_TYPES } from '@/constants/appConstants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateDashboardPdf } from '@/lib/pdfUtils';
import { FileDown, DownloadCloud } from 'lucide-react';
import Image from 'next/image';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;

  const handleDownloadPdf = () => {
    generateDashboardPdf(i18n, DASHBOARD_METRICS, LOAN_TYPES, BANKS_DATA);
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
          <CardDescription>{t('reportPage.description')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-12">
          <DownloadCloud className="h-24 w-24 text-primary opacity-75" />
          <p className="text-center text-muted-foreground">
            {t('reportPage.infoText')}
          </p>
          <Button onClick={handleDownloadPdf} size="lg" className="shadow-md hover:shadow-lg transition-shadow">
            <DownloadCloud className="mr-2 h-5 w-5" />
            {t('reportPage.downloadButton')}
          </Button>
        </CardContent>
      </Card>
       <div className="mt-12 flex flex-col items-center">
            <Image
                src="https://picsum.photos/seed/reportgraphics/600/300"
                alt={t('reportPage.imageAlt')}
                width={600}
                height={300}
                className="rounded-lg shadow-lg"
                data-ai-hint="financial report"
            />
            <p className="mt-4 text-sm text-muted-foreground italic">
                {t('reportPage.imageCaption')}
            </p>
        </div>
    </div>
  );
}

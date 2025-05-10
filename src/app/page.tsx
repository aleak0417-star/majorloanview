// src/app/page.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { DASHBOARD_METRICS, BANKS_DATA, LOAN_TYPES } from '@/constants/appConstants';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { AISuggestions } from '@/components/dashboard/AISuggestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Activity, Download } from 'lucide-react';
import { LoanInterestRatesChart } from '@/components/dashboard/LoanInterestRatesChart';
import { BankLoanRatesTable } from '@/components/dashboard/BankLoanRatesTable';
import { Button } from '@/components/ui/button';
import { generateDashboardPdf } from '@/lib/pdfUtils';

export default function DashboardPage() {
  const i18n = useI18n();
  const { t } = i18n;

  const handleDownloadPdf = () => {
    generateDashboardPdf(i18n, DASHBOARD_METRICS, LOAN_TYPES, BANKS_DATA);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('dashboard.title')}
        </h1>
        <Button onClick={handleDownloadPdf} variant="outline" className="shadow-md hover:shadow-lg transition-shadow">
          <Download className="mr-2 h-4 w-4" />
          {t('pdf.downloadSummary')}
        </Button>
      </div>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DASHBOARD_METRICS.map((metric) => (
          <MetricCard key={metric.labelKey} metric={metric} />
        ))}
      </section>
      
      <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <AISuggestions />
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-6 w-6 text-primary" />
              <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {/* Placeholder for recent activity */}
            <div className="flex flex-col items-center justify-center h-40 space-y-2 text-center">
              <Image 
                src="https://picsum.photos/seed/activity/200/100" 
                alt="Abstract activity representation"
                width={200}
                height={100}
                className="rounded-md opacity-75"
                data-ai-hint="abstract graph"
              />
              <p className="text-sm text-muted-foreground">{t('dashboard.noRecentActivity')}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
         <LoanInterestRatesChart />
      </section>

      <section>
        <BankLoanRatesTable banksData={BANKS_DATA} />
      </section>
    </div>
  );
}

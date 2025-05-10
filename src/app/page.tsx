// src/app/page.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { DASHBOARD_METRICS } from '@/constants/appConstants';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { AISuggestions } from '@/components/dashboard/AISuggestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Activity } from 'lucide-react';

export default function DashboardPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {t('dashboard.title')}
      </h1>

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
        {/* Placeholder for charts or other visualizations */}
         <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Loan Trends</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
             <Image 
                src="https://picsum.photos/seed/trends/600/300" 
                alt="Loan trends graph placeholder"
                width={600}
                height={300}
                className="rounded-md"
                data-ai-hint="finance chart"
              />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

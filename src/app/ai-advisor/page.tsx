// src/app/ai-advisor/page.tsx
"use client";

import { AiLoanAdvisor } from '@/components/dashboard/AiLoanAdvisor';
import { useI18n } from '@/hooks/useI18n';
import { Sparkles } from 'lucide-react';

export default function AiAdvisorPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Sparkles className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('nav.aiAdvisor')}
        </h1>
      </div>
      <AiLoanAdvisor />
    </div>
  );
}

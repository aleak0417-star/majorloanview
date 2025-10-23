
// src/components/dashboard/KeyRateStats.tsx
"use client";

import type { FC } from 'react';
import type { KeyRateStat, LoanType as LoanTypeInterface } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface KeyRateStatsProps {
  allLoanTypes: LoanTypeInterface[];
}

const TextStat: FC<{ stat: KeyRateStat }> = ({ stat }) => {
  const { t } = useI18n();
  const Icon = stat.icon;
  return (
    <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 transition-colors">
      {Icon && <Icon className="h-5 w-5 text-primary shrink-0" />}
      <div className="flex flex-wrap items-baseline gap-x-2">
        <p className="text-sm font-semibold text-foreground whitespace-nowrap">{t(stat.labelKey)}:</p>
        <p className="text-sm text-muted-foreground">{stat.value}</p>
      </div>
    </div>
  );
};

export const KeyRateStats: FC<KeyRateStatsProps> = ({ allLoanTypes }) => {
  const { t, formatNumber } = useI18n();

  // This component will now always show the base interest rates for all main loan types.
  const stats: KeyRateStat[] = allLoanTypes.map(loanType => ({
    labelKey: loanType.nameKey,
    value: `${formatNumber(loanType.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
    icon: loanType.icon,
  }));
  
  if (stats.length === 0) {
     return null; // Don't render if there are no loan types defined
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{t('dashboard.keyRateStatistics.title')}</CardTitle>
        <CardDescription className="text-xs">{t('dashboard.keyRateStatistics.description')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-x-4 gap-y-1">
        {stats.map(stat => (
          <TextStat key={stat.labelKey} stat={stat} />
        ))}
      </CardContent>
    </Card>
  );
};

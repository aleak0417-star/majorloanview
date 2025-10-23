// src/components/dashboard/KeyRateStats.tsx
"use client";

import type { FC } from 'react';
import type { FilteredBankLoanProduct, KeyRateStat, LoanType as LoanTypeInterface } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface KeyRateStatsProps {
  filteredLoanProducts: FilteredBankLoanProduct[];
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


export const KeyRateStats: FC<KeyRateStatsProps> = ({ filteredLoanProducts, allLoanTypes }) => {
  const { t, formatNumber } = useI18n();

  const isFiltered = filteredLoanProducts.length < allLoanTypes.length * 2; // A simple heuristic to check if filters are applied

  const getStats = () => {
    if (!isFiltered) {
      // If no filters are applied, show default rates for all loan types
      return allLoanTypes.map(loanType => ({
        labelKey: loanType.nameKey,
        value: `${t('dashboard.keyRateStatistics.avgRateSuffix')} ${formatNumber(loanType.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
        icon: loanType.icon,
      }));
    }

    // If filters are applied, calculate stats from filtered products
    if (!filteredLoanProducts || filteredLoanProducts.length === 0) {
      return [];
    }
  
    const loanTypeStats: { [key: string]: { sum: number; count: number; nameKey: string; icon?: React.ElementType } } = {};
    
    filteredLoanProducts.forEach(product => {
      if (!loanTypeStats[product.loanTypeId]) {
        loanTypeStats[product.loanTypeId] = { sum: 0, count: 0, nameKey: product.loanTypeNameKey, icon: product.loanTypeIcon };
      }
      loanTypeStats[product.loanTypeId].sum += product.interestRate;
      loanTypeStats[product.loanTypeId].count += 1;
    });
  
    return Object.entries(loanTypeStats).map(([_, stat]) => {
      const avgRate = stat.sum / stat.count;
      return {
        labelKey: stat.nameKey,
        value: `${t('dashboard.keyRateStatistics.avgRateSuffix')} ${formatNumber(avgRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
        icon: stat.icon,
      }
    });
  }

  const stats = getStats();
  
  if (stats.length === 0) {
     return (
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>{t('dashboard.keyRateStatistics.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{t('dashboard.keyRateStatistics.noData')}</p>
        </CardContent>
      </Card>
    );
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

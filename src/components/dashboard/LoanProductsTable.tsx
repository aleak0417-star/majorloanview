// src/components/dashboard/LoanProductsTable.tsx
"use client";

import type { FC } from 'react';
import type { FilteredBankLoanProduct } from '@/types';
import { RATE_THRESHOLDS } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote } from 'lucide-react'; 
import { cn } from '@/lib/utils';

interface LoanProductsTableProps {
  loanProducts: FilteredBankLoanProduct[];
}

export const LoanProductsTable: FC<LoanProductsTableProps> = ({ loanProducts }) => {
  const { t, formatNumber } = useI18n();

  const getRateColorClass = (rate: number): string => {
    if (rate <= RATE_THRESHOLDS.low) return "text-green-600 dark:text-green-400"; 
    if (rate <= RATE_THRESHOLDS.medium) return "text-yellow-600 dark:text-yellow-400"; 
    return "text-red-600 dark:text-red-500"; 
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Banknote className="h-6 w-6 text-primary" /> 
          <CardTitle>{t('dashboard.bankLoanRates.title')}</CardTitle>
        </div>
        <CardDescription>{t('dashboard.bankLoanRates.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {loanProducts.length > 0 ? (
            <div className="max-h-[500px] overflow-y-auto">
                <Table>
                <TableHeader className="sticky top-0 bg-card">
                    <TableRow>
                    <TableHead>{t('dashboard.bankLoanRates.bankName')}</TableHead>
                    <TableHead>{t('dashboard.bankLoanRates.loanType')}</TableHead>
                    <TableHead className="text-right">{t('dashboard.bankLoanRates.interestRate')}</TableHead>
                    <TableHead className="text-right">{t('pdf.loanSummary.tenure')} (Yrs)</TableHead>
                    <TableHead className="text-right">{t('dashboard.bankLoanRates.tooltip.processingFee').split(':')[0].trim()}</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loanProducts.map((product, index) => {
                    const LoanIcon = product.loanTypeIcon;
                    const rateColor = getRateColorClass(product.interestRate);

                    return (
                        <TableRow key={`${product.bankId}-${product.loanTypeId}-${index}`}>
                        <TableCell>
                            <div className="font-medium">{product.bankName}</div>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center font-medium">
                            {LoanIcon && <LoanIcon className="mr-2 h-5 w-5 text-primary" />}
                            {t(product.loanTypeNameKey)}
                            </div>
                        </TableCell>
                        <TableCell className={cn("text-right font-semibold", rateColor)}>
                            {formatNumber(product.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                        </TableCell>
                        <TableCell className="text-right">
                            {(product.maxTenure / 12).toFixed(0)}
                        </TableCell>
                        <TableCell className="text-right">
                            {formatNumber(product.processingFee, { style: 'currency', currency: 'INR', minimumFractionDigits: 0 })}
                        </TableCell>
                        </TableRow>
                    );
                    })}
                </TableBody>
                </Table>
            </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            {t('dashboard.bankLoanRates.noResults')}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

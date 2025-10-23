// src/components/dashboard/LoanTypesSummary.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LOAN_TYPES } from '@/constants/appConstants';

const getRateColorClass = (rate: number): string => {
    if (rate <= 9.5) return "text-green-600 dark:text-green-400";
    if (rate <= 12.5) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-500";
};


export const LoanTypesSummary = () => {
    const { t, formatNumber } = useI18n();

    const loanData = LOAN_TYPES.map(lt => ({
        type: t(lt.nameKey),
        interest: `${formatNumber(lt.interestRate, { minimumFractionDigits: 1, maximumFractionDigits: 2 })}%`,
        tenure: Math.floor(lt.maxTenure / 12),
        avgRate: lt.interestRate,
    }));

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Banknote className="h-6 w-6 text-primary" />
                        <CardTitle>{t('dashboard.loanInterestRatesChart.title')}</CardTitle>
                    </div>
                </div>
                <CardDescription>{t('dashboard.loanInterestRatesChart.description')}</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('compareLoans.loanType')}</TableHead>
                            <TableHead>{t('compareLoans.interestRate')} (p.a.)</TableHead>
                            <TableHead>{t('compareLoans.maxTenure').replace(' (Months)',' (Years)')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loanData.map((loan) => (
                            <TableRow key={loan.type} className="transition-transform duration-200 hover:scale-[1.02] hover:bg-muted/50 cursor-pointer">
                                <TableCell className="font-medium">{loan.type}</TableCell>
                                <TableCell className={cn("font-semibold", getRateColorClass(loan.avgRate))}>{loan.interest}</TableCell>
                                <TableCell>{loan.tenure} {t('pdf.years', {defaultValue: 'years'})}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};

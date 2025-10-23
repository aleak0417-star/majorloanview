// src/components/dashboard/LoanTypesSummary.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';

const loanData = [
  { type: "Personal Loan", interest: "10.5% – 16%", tenure: 5, amount: "₹10L", avgRate: 13.25 },
  { type: "Home Loan", interest: "8.3% – 9.8%", tenure: 30, amount: "₹1 Cr", avgRate: 9.05 },
  { type: "Education Loan", interest: "8% – 13%", tenure: 15, amount: "₹25L", avgRate: 10.5 },
  { type: "Vehicle Loan", interest: "9% – 12%", tenure: 7, amount: "₹20L", avgRate: 10.5 },
  { type: "Gold Loan", interest: "7% – 10%", tenure: 3, amount: "₹5L", avgRate: 8.5 },
  { type: "Business Loan", interest: "11% – 18%", tenure: 10, amount: "₹50L", avgRate: 14.5 }
];

const getRateColorClass = (rate: number): string => {
    if (rate <= 9.5) return "text-green-600 dark:text-green-400";
    if (rate <= 12.5) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-500";
};


export const LoanTypesSummary = () => {
    const { t } = useI18n();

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
                            <TableHead>Loan Type</TableHead>
                            <TableHead>Interest Rate (p.a.)</TableHead>
                            <TableHead>Max Tenure</TableHead>
                            <TableHead>Max Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loanData.map((loan) => (
                            <TableRow key={loan.type} className="transition-transform duration-200 hover:scale-[1.02] hover:bg-muted/50 cursor-pointer">
                                <TableCell className="font-medium">{loan.type}</TableCell>
                                <TableCell className={cn("font-semibold", getRateColorClass(loan.avgRate))}>{loan.interest}</TableCell>
                                <TableCell>{loan.tenure} years</TableCell>
                                <TableCell>{loan.amount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};

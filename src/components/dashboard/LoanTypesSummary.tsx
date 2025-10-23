// src/components/dashboard/LoanTypesSummary.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote, Copy } from 'lucide-react';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';

const loanData = [
  { type: "Personal Loan", interest: "10.5% – 16%", tenure: "5 years", amount: "₹10L", features: "No collateral, quick approval" },
  { type: "Home Loan", interest: "8.3% – 9.8%", tenure: "30 years", amount: "₹1 Cr", features: "Tax benefits on interest" },
  { type: "Education Loan", interest: "8% – 13%", tenure: "15 years", amount: "₹25L", features: "Moratorium during study period" },
  { type: "Vehicle Loan", interest: "9% – 12%", tenure: "7 years", amount: "₹20L", features: "New/used vehicles covered" },
  { type: "Gold Loan", interest: "7% – 10%", tenure: "3 years", amount: "₹5L", features: "Secured by gold ornaments" },
  { type: "Business Loan", interest: "11% – 18%", tenure: "10 years", amount: "₹50L", features: "For startups or expansion" }
];

export const LoanTypesSummary = () => {
    const { t } = useI18n();
    const { toast } = useToast();

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "Copied!",
            description: "Loan features copied to clipboard.",
        });
    }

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
                            <TableHead className="flex items-center justify-between">
                                Key Features
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(loanData.map(l => `${l.type}: ${l.features}`).join('\n'))}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loanData.map((loan) => (
                            <TableRow key={loan.type}>
                                <TableCell className="font-medium">{loan.type}</TableCell>
                                <TableCell>{loan.interest}</TableCell>
                                <TableCell>{loan.tenure}</TableCell>
                                <TableCell>{loan.amount}</TableCell>
                                <TableCell>{loan.features}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};

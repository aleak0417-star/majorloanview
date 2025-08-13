// src/app/emi-calculator/page.tsx
"use client";

import { useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { calculateLoanDetails } from '@/lib/loanUtils';
import type { LoanDetails } from '@/lib/loanUtils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calculator, Calendar, Banknote, Percent, TrendingUp, BarChart } from 'lucide-react';

interface AmortizationData {
  month: number;
  principal: number;
  interest: number;
  totalPayment: number;
  remainingBalance: number;
}

export default function EMICalculatorPage() {
  const { t, formatNumber } = useI18n();
  const [loanAmount, setLoanAmount] = useState<number>(1000000); // 10 Lakhs
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [loanTenure, setLoanTenure] = useState<number>(20); // in years
  
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);
  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationData[]>([]);

  const handleCalculate = () => {
    const tenureInMonths = loanTenure * 12;
    if (loanAmount > 0 && interestRate > 0 && tenureInMonths > 0) {
      const details = calculateLoanDetails(loanAmount, interestRate, tenureInMonths);
      setLoanDetails(details);

      if (details) {
        let balance = loanAmount;
        const schedule: AmortizationData[] = [];
        const monthlyRate = interestRate / 12 / 100;
        for (let i = 1; i <= tenureInMonths; i++) {
          const interestPayment = balance * monthlyRate;
          const principalPayment = details.emi - interestPayment;
          balance -= principalPayment;
          schedule.push({
            month: i,
            principal: principalPayment,
            interest: interestPayment,
            totalPayment: details.emi,
            remainingBalance: Math.max(0, balance),
          });
        }
        setAmortizationSchedule(schedule);
      }
    } else {
      setLoanDetails(null);
      setAmortizationSchedule([]);
    }
  };

  const tenureOptions = [5, 10, 15, 20, 25, 30];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Calculator className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('emiCalculator.title')}
        </h1>
      </div>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>{t('emiCalculator.calculatorTitle')}</CardTitle>
          <CardDescription>{t('emiCalculator.calculatorDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="loanAmount">{t('compareLoans.loanAmount')}</Label>
            <Input id="loanAmount" type="number" value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="interestRate">{t('compareLoans.interestRate')} (%)</Label>
            <Input id="interestRate" type="number" step="0.01" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="loanTenure">{t('emiCalculator.tenureInYears')}</Label>
            <Input id="loanTenure" type="number" value={loanTenure} onChange={e => setLoanTenure(Number(e.target.value))} />
          </div>
          <div className="md:col-span-3 flex justify-center">
            <Button onClick={handleCalculate} size="lg">
              <BarChart className="mr-2 h-5 w-5" />
              {t('compareLoans.calculateEMIButton')}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {loanDetails && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="shadow-lg lg:col-span-1">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-primary" />
                        <CardTitle>{t('compareLoans.emiDetails')}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <p className="text-sm text-primary font-medium">{t('compareLoans.monthlyEMI')}</p>
                        <p className="text-3xl font-bold text-primary">
                            {formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' })}
                        </p>
                    </div>
                     <div className="space-y-2 text-sm">
                        <div className="flex justify-between p-2 rounded-md hover:bg-muted/50">
                            <span className="text-muted-foreground">{t('compareLoans.principalAmount')}</span>
                            <span className="font-medium text-foreground">{formatNumber(loanDetails.principal, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                         <div className="flex justify-between p-2 rounded-md hover:bg-muted/50">
                            <span className="text-muted-foreground">{t('compareLoans.totalInterest')}</span>
                            <span className="font-medium text-foreground">{formatNumber(loanDetails.totalInterest, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                         <div className="flex justify-between p-2 rounded-md hover:bg-muted/50 text-base font-semibold">
                            <span className="text-foreground">{t('compareLoans.totalPayment')}</span>
                            <span className="text-primary">{formatNumber(loanDetails.totalPayment, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="shadow-lg lg:col-span-2">
              <CardHeader>
                <CardTitle>{t('emiCalculator.emiOptionsTitle')}</CardTitle>
                <CardDescription>{t('emiCalculator.emiOptionsDescription', { amount: formatNumber(loanAmount), rate: formatNumber(interestRate) })}</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('emiCalculator.tenureInYears')}</TableHead>
                      <TableHead className="text-right">{t('compareLoans.monthlyEMI')}</TableHead>
                      <TableHead className="text-right">{t('compareLoans.totalInterest')}</TableHead>
                      <TableHead className="text-right">{t('compareLoans.totalPayment')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tenureOptions.map(years => {
                      const details = calculateLoanDetails(loanAmount, interestRate, years * 12);
                      if (!details) return null;
                      return (
                        <TableRow key={years}>
                          <TableCell>{years} {t('pdf.years')}</TableCell>
                          <TableCell className="text-right font-semibold">{formatNumber(details.emi, { style: 'currency', currency: 'INR' })}</TableCell>
                          <TableCell className="text-right">{formatNumber(details.totalInterest, { style: 'currency', currency: 'INR' })}</TableCell>
                          <TableCell className="text-right">{formatNumber(details.totalPayment, { style: 'currency', currency: 'INR' })}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
        </div>
      )}
      
       {amortizationSchedule.length > 0 && (
          <Card className="shadow-xl">
              <CardHeader>
                  <CardTitle>{t('pdf.paymentPlan.title')}</CardTitle>
                  <CardDescription>{t('emiCalculator.amortizationDescription')}</CardDescription>
              </CardHeader>
              <CardContent className="max-h-[500px] overflow-y-auto">
                   <Table>
                      <TableHeader className="sticky top-0 bg-card">
                          <TableRow>
                              <TableHead>#</TableHead>
                              <TableHead className="text-right">{t('pdf.loanSummary.principalAmount')}</TableHead>
                              <TableHead className="text-right">{t('compareLoans.totalInterest')}</TableHead>
                              <TableHead className="text-right">{t('pdf.paymentPlan.balance')}</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {amortizationSchedule.map(row => (
                              <TableRow key={row.month}>
                                  <TableCell>{row.month}</TableCell>
                                  <TableCell className="text-right">{formatNumber(row.principal, { style: 'currency', currency: 'INR' })}</TableCell>
                                  <TableCell className="text-right">{formatNumber(row.interest, { style: 'currency', currency: 'INR' })}</TableCell>
                                  <TableCell className="text-right">{formatNumber(row.remainingBalance, { style: 'currency', currency: 'INR' })}</TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </CardContent>
          </Card>
       )}
    </div>
  );
}

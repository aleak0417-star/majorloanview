// src/app/compare/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import { calculateLoanDetails } from '@/lib/loanUtils';
import type { LoanDetails } from '@/lib/loanUtils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Calculator, Landmark, BarChart, TrendingUp } from 'lucide-react';

export default function CompareLoansPage() {
  const { t, formatNumber } = useI18n();
  const [loanAmount, setLoanAmount] = useState<number>(500000); // Default to 5 Lakh INR
  const [loanTenure, setLoanTenure] = useState<number>(60); // in months, e.g., 5 years
  const [selectedLoanTypeRate, setSelectedLoanTypeRate] = useState<number | null>(LOAN_TYPES[0]?.interestRate || null);
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);

  useEffect(() => {
    // On initial load, try to get data from localStorage
    const savedData = localStorage.getItem('loanReportData');
    if (savedData) {
      const { loanAmount, loanTenureMonths, interestRate } = JSON.parse(savedData);
      setLoanAmount(loanAmount || 500000);
      setLoanTenure(loanTenureMonths || 60);
      setSelectedLoanTypeRate(interestRate || LOAN_TYPES[0]?.interestRate || null);
    }
  }, []);

  const handleCalculateEMI = () => {
    if (loanAmount > 0 && loanTenure > 0 && selectedLoanTypeRate !== null) {
      const details = calculateLoanDetails(loanAmount, selectedLoanTypeRate, loanTenure);
      setLoanDetails(details);
      if (details) {
        // Save to localStorage for the report page
        localStorage.setItem('loanReportData', JSON.stringify({
          loanAmount: loanAmount,
          interestRate: selectedLoanTypeRate,
          loanTenureMonths: loanTenure,
          ...details
        }));
      }
    } else {
      setLoanDetails(null);
      localStorage.removeItem('loanReportData');
    }
  };
  
  const handleLoanTypeChangeForEMI = (rate: number) => {
    setSelectedLoanTypeRate(rate);
    const details = calculateLoanDetails(loanAmount, rate, loanTenure);
    setLoanDetails(details);
     if (details) {
        localStorage.setItem('loanReportData', JSON.stringify({
          loanAmount: loanAmount,
          interestRate: rate,
          loanTenureMonths: loanTenure,
          ...details
        }));
      }
  };
  
  const handleAmountChange = (value: number | string) => {
    const numValue = Number(value);
    setLoanAmount(numValue);
    setLoanDetails(null); 
    localStorage.removeItem('loanReportData');
  }

  const handleTenureChange = (value: number | string) => {
    const numValue = Number(value);
    setLoanTenure(numValue);
    setLoanDetails(null);
    localStorage.removeItem('loanReportData');
  }

  const handleRateChange = (value: number | string) => {
    const numValue = Number(value);
    setSelectedLoanTypeRate(numValue);
    setLoanDetails(null);
    localStorage.removeItem('loanReportData');
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Landmark className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('compareLoans.title')}
        </h1>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>{t('compareLoans.loanTypeComparison')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('compareLoans.loanType')}</TableHead>
                <TableHead className="text-right">{t('compareLoans.interestRate')}</TableHead>
                <TableHead className="text-right">{t('compareLoans.maxTenure')}</TableHead>
                <TableHead className="text-right">{t('compareLoans.maxAmount')}</TableHead>
                <TableHead className="text-center">{t('compareLoans.action')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {LOAN_TYPES.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell className="font-medium flex items-center">
                    {loan.icon && <loan.icon className="mr-2 h-5 w-5 text-primary" />}
                    {t(loan.nameKey)}
                  </TableCell>
                  <TableCell className="text-right">{formatNumber(loan.interestRate)}%</TableCell>
                  <TableCell className="text-right">{loan.maxTenure}</TableCell>
                  <TableCell className="text-right">{formatNumber(loan.maxAmount, { style: 'currency', currency: 'INR' })}</TableCell>
                  <TableCell className="text-center">
                    <Button variant="outline" size="sm" onClick={() => handleLoanTypeChangeForEMI(loan.interestRate)}>
                      {t('compareLoans.selectForEMI')}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calculator className="h-6 w-6 text-primary" />
              <CardTitle>{t('compareLoans.calculateEMI')}</CardTitle>
            </div>
            <CardDescription>
              {selectedLoanTypeRate !== null 
                ? t('compareLoans.usingSelectedRate', { rate: formatNumber(selectedLoanTypeRate) })
                : t('compareLoans.selectOrEnterRate')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="loanAmount">{t('compareLoans.loanAmount')} ({t('currency.inr')})</Label>
                <span className="text-sm font-semibold text-primary">{formatNumber(loanAmount, {style: 'currency', currency:'INR', minimumFractionDigits: 0})}</span>
              </div>
              <div className="flex items-center gap-4">
                 <Slider
                    id="loanAmountSlider"
                    min={10000}
                    max={10000000}
                    step={10000}
                    value={[loanAmount]}
                    onValueChange={(value) => handleAmountChange(value[0])}
                    className="w-full"
                  />
                  <Input
                    id="loanAmount"
                    type="number"
                    value={loanAmount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    placeholder="e.g., 500000"
                    className="w-40"
                  />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="loanTenure">{t('compareLoans.loanTenure')}</Label>
                <Input
                  id="loanTenure"
                  type="number"
                  value={loanTenure}
                  onChange={(e) => handleTenureChange(e.target.value)}
                  placeholder="e.g., 60"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="interestRateManual">{t('compareLoans.interestRate')} (%)</Label>
                <Input
                  id="interestRateManual"
                  type="number"
                  step="0.01"
                  value={selectedLoanTypeRate ?? ''}
                  onChange={(e) => handleRateChange(e.target.value)}
                  placeholder="e.g., 8.5"
                  className="mt-1"
                />
              </div>
            </div>
            <Button onClick={handleCalculateEMI} className="w-full sm:w-auto">
                <BarChart className="mr-2 h-4 w-4" />
                {t('compareLoans.calculateEMIButton')}
            </Button>
            {!loanDetails && (loanAmount <= 0 || loanTenure <= 0 || selectedLoanTypeRate === null) && (
              <p className="text-sm text-muted-foreground text-center pt-2">{t('compareLoans.enterAllDetails')}</p>
            )}
             {!loanDetails && loanAmount > 0 && loanTenure > 0 && selectedLoanTypeRate !== null && (
               <p className="text-sm text-muted-foreground text-center pt-2">{t('compareLoans.clickToCalculateEMI')}</p>
            )}
          </CardContent>
        </Card>
        
        {loanDetails && (
            <Card className="shadow-lg animate-in fade-in-50 duration-500">
                 <CardHeader>
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-primary" />
                        <CardTitle>{t('compareLoans.emiDetails')}</CardTitle>
                    </div>
                    <CardDescription>{t('compareLoans.loanRepaymentBreakdown')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <p className="text-sm text-primary font-medium">{t('compareLoans.monthlyEMI').split(':')[0]}</p>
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
                         <Separator />
                         <div className="flex justify-between p-2 rounded-md hover:bg-muted/50 text-base">
                            <span className="font-semibold text-foreground">{t('compareLoans.totalPayment')}</span>
                            <span className="font-bold text-primary">{formatNumber(loanDetails.totalPayment, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

// src/app/compare/page.tsx
"use client";

import { useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import { calculateEMI } from '@/lib/loanUtils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator';
import { Calculator, Landmark } from 'lucide-react';

export default function CompareLoansPage() {
  const { t, formatNumber } = useI18n();
  const [loanAmount, setLoanAmount] = useState<number>(500000); // Default to 5 Lakh INR
  const [loanTenure, setLoanTenure] = useState<number>(60); // in months, e.g., 5 years
  const [selectedLoanTypeRate, setSelectedLoanTypeRate] = useState<number | null>(LOAN_TYPES[0]?.interestRate || null);
  const [calculatedEMI, setCalculatedEMI] = useState<number | null>(null);

  const handleCalculateEMI = () => {
    if (loanAmount > 0 && loanTenure > 0 && selectedLoanTypeRate !== null) {
      const emi = calculateEMI(loanAmount, selectedLoanTypeRate, loanTenure);
      setCalculatedEMI(emi);
    } else {
      setCalculatedEMI(null);
    }
  };
  
  const handleLoanTypeChangeForEMI = (rate: number) => {
    setSelectedLoanTypeRate(rate);
    if (loanAmount > 0 && loanTenure > 0) {
      const emi = calculateEMI(loanAmount, rate, loanTenure);
      setCalculatedEMI(emi);
    } else {
      setCalculatedEMI(null);
    }
  };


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
                <TableHead className="text-center">Action</TableHead>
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
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="loanAmount">{t('compareLoans.loanAmount')} ({t('currency.inr')})</Label>
              <Input
                id="loanAmount"
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                placeholder="e.g., 500000"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="loanTenure">{t('compareLoans.loanTenure')}</Label>
              <Input
                id="loanTenure"
                type="number"
                value={loanTenure}
                onChange={(e) => setLoanTenure(Number(e.target.value))}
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
                onChange={(e) => setSelectedLoanTypeRate(Number(e.target.value))}
                placeholder="e.g., 8.5"
                className="mt-1"
              />
            </div>
          </div>
          <Button onClick={handleCalculateEMI} className="w-full sm:w-auto">
            {t('compareLoans.calculateEMIButton')}
          </Button>
          {calculatedEMI !== null && (
            <div className="mt-4 p-4 bg-accent/20 rounded-md text-center">
              <p className="text-lg font-semibold text-accent-foreground">
                {t('compareLoans.monthlyEMI', { emi: formatNumber(calculatedEMI, { style: 'currency', currency: 'INR' }) })}
              </p>
            </div>
          )}
          {calculatedEMI === null && loanAmount > 0 && loanTenure > 0 && selectedLoanTypeRate !== null && (
             <p className="text-sm text-muted-foreground text-center">{t('compareLoans.clickToCalculateEMI')}</p>
          )}
           {calculatedEMI === null && (loanAmount <= 0 || loanTenure <= 0 || selectedLoanTypeRate === null) && (
             <p className="text-sm text-muted-foreground text-center">{t('compareLoans.enterAllDetails')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

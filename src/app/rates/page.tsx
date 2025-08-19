// src/app/rates/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import { Table, TableBody, TableCell, TableCaption, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HandCoins } from 'lucide-react';

export default function InterestRatesPage() {
  const { t, formatNumber, formatDate } = useI18n();
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentDate(new Date());
  }, []);

  const formattedDate = currentDate ? formatDate(currentDate, { year: 'numeric', month: 'long', day: 'numeric' }) : '...';

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <HandCoins className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('interestRatesPage.title')}
        </h1>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>{t('interestRatesPage.loanCategory')}</CardTitle>
          <CardDescription>
            {t('interestRatesPage.updatedOn', { date: formattedDate })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('interestRatesPage.loanCategory')}</TableHead>
                <TableHead className="text-right">{t('interestRatesPage.rate')}</TableHead>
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
                </TableRow>
              ))}
            </TableBody>
            <TableCaption>{t('interestRatesPage.updatedOn', { date: currentDate ? formatDate(currentDate) : '...' })}</TableCaption>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// src/components/dashboard/BankLoanRatesTable.tsx
"use client";

import type { FC } from 'react';
import Image from 'next/image';
import type { Bank } from '@/types';
import { LOAN_TYPES } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote } from 'lucide-react'; // Corrected import

interface BankLoanRatesTableProps {
  banksData: Bank[];
}

export const BankLoanRatesTable: FC<BankLoanRatesTableProps> = ({ banksData }) => {
  const { t, formatNumber } = useI18n();

  const allBankLoanProducts = banksData.flatMap(bank => 
    bank.loanProducts.map(product => ({
      bankId: bank.id,
      bankName: bank.name,
      bankLogoUrl: bank.logoUrl,
      loanTypeId: product.loanTypeId,
      interestRate: product.interestRate,
    }))
  );

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Banknote className="h-6 w-6 text-primary" /> {/* Corrected usage */}
          <CardTitle>{t('dashboard.bankLoanRates.title')}</CardTitle>
        </div>
        <CardDescription>{t('dashboard.bankLoanRates.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {allBankLoanProducts.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('dashboard.bankLoanRates.bankName')}</TableHead>
                <TableHead>{t('dashboard.bankLoanRates.loanType')}</TableHead>
                <TableHead className="text-right">{t('dashboard.bankLoanRates.interestRate')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allBankLoanProducts.map((product, index) => {
                const loanTypeDetails = LOAN_TYPES.find(lt => lt.id === product.loanTypeId);
                const LoanIcon = loanTypeDetails?.icon;

                return (
                  <TableRow key={`${product.bankId}-${product.loanTypeId}-${index}`}>
                    <TableCell className="font-medium flex items-center">
                      {product.bankLogoUrl && (
                        <Image 
                          src={product.bankLogoUrl} 
                          alt={`${product.bankName} logo`} 
                          width={24} 
                          height={24} 
                          className="mr-2 rounded-full object-contain"
                          data-ai-hint="bank logo"
                        />
                      )}
                      {!product.bankLogoUrl && <Banknote className="mr-2 h-5 w-5 text-muted-foreground" />} {/* Corrected usage */}
                      {product.bankName}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        {LoanIcon && <LoanIcon className="mr-2 h-5 w-5 text-primary" />}
                        {loanTypeDetails ? t(loanTypeDetails.nameKey) : product.loanTypeId}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{formatNumber(product.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            {t('dashboard.noRecentActivity')} {/* Re-using a generic "no data" message, can be more specific */}
          </p>
        )}
      </CardContent>
    </Card>
  );
};


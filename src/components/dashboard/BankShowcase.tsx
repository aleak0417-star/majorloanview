
// src/components/dashboard/BankShowcase.tsx
"use client";

import type { FC } from 'react';
import Image from 'next/image';
import type { Bank } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Building } from 'lucide-react';

interface BankShowcaseProps {
  banks: Bank[];
}

export const BankShowcase: FC<BankShowcaseProps> = ({ banks }) => {
  const { t } = useI18n();

  if (!banks || banks.length === 0) {
     return null;
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
            <Building className="h-5 w-5 text-primary" />
            {t('dashboard.bankLoanRates.filters.allBanks')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-6 p-4">
            {banks.map(bank => (
                <div key={bank.id} className="flex flex-col items-center gap-2 text-center w-24">
                <Image 
                    src={bank.logoUrl || `https://placehold.co/40x40/e2e8f0/64748b?text=${bank.name.charAt(0)}`}
                    alt={`${bank.name} logo`}
                    width={40}
                    height={40}
                    className="rounded-full object-contain"
                />
                <span className="text-xs font-medium text-muted-foreground truncate w-full" title={bank.name}>
                    {bank.name}
                </span>
                </div>
            ))}
            </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

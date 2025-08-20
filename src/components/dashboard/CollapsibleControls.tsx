// src/components/dashboard/CollapsibleControls.tsx
"use client";

import type { FC } from 'react';
import { useI18n } from '@/hooks/useI18n';
import type { Bank, LoanType } from '@/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { DashboardControls } from './DashboardControls';
import { Filter } from 'lucide-react';

interface CollapsibleControlsProps {
  banks: Bank[];
  loanTypes: LoanType[];
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  selectedBank: string;
  onSelectedBankChange: (bankId: string) => void;
  selectedLoanType: string;
  onSelectedLoanTypeChange: (loanTypeId: string) => void;
  selectedBankCategory: string;
  onSelectedBankCategoryChange: (category: string) => void;
  minRate: string;
  onMinRateChange: (rate: string) => void;
  maxRate: string;
  onMaxRateChange: (rate: string) => void;
}

export const CollapsibleControls: FC<CollapsibleControlsProps> = (props) => {
  const { t } = useI18n();

  return (
    <Accordion type="single" collapsible className="w-full border rounded-lg px-4 bg-card shadow-sm">
      <AccordionItem value="filters">
        <AccordionTrigger>
          <div className="flex items-center gap-2 text-base font-medium">
            <Filter className="h-5 w-5 text-primary" />
            {t('dashboard.collapsibleControls.title')}
          </div>
        </AccordionTrigger>
        <AccordionContent className="pt-4 pb-2">
          <DashboardControls {...props} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

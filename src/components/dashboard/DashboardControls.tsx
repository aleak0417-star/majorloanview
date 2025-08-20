// src/components/dashboard/DashboardControls.tsx
"use client";

import type { FC } from 'react';
import { useI18n } from '@/hooks/useI18n';
import type { Bank, LoanType } from '@/types';
import { BANK_CATEGORIES } from '@/constants/appConstants';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DashboardControlsProps {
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

export const DashboardControls: FC<DashboardControlsProps> = ({
  banks,
  loanTypes,
  searchTerm,
  onSearchTermChange,
  selectedBank,
  onSelectedBankChange,
  selectedLoanType,
  onSelectedLoanTypeChange,
  selectedBankCategory,
  onSelectedBankCategoryChange,
  minRate,
  onMinRateChange,
  maxRate,
  onMaxRateChange,
}) => {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-end">
      {/* Search Input */}
      <div className="space-y-2">
        <Label htmlFor="search-loans">{t('dashboard.bankLoanRates.filters.searchPlaceholder').split("...")[0]}</Label>
        <Input
          id="search-loans"
          type="text"
          placeholder={t('dashboard.bankLoanRates.filters.searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
        />
      </div>

      {/* Bank Filter */}
      <div className="space-y-2">
        <Label htmlFor="bank-filter">{t('dashboard.bankLoanRates.filters.selectBank')}</Label>
        <Select value={selectedBank} onValueChange={onSelectedBankChange}>
          <SelectTrigger id="bank-filter">
            <SelectValue placeholder={t('dashboard.bankLoanRates.filters.allBanks')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('dashboard.bankLoanRates.filters.allBanks')}</SelectItem>
            {banks.map(bank => (
              <SelectItem key={bank.id} value={bank.id}>{bank.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Loan Type Filter */}
      <div className="space-y-2">
        <Label htmlFor="loantype-filter">{t('dashboard.bankLoanRates.filters.selectLoanType')}</Label>
        <Select value={selectedLoanType} onValueChange={onSelectedLoanTypeChange}>
          <SelectTrigger id="loantype-filter">
            <SelectValue placeholder={t('dashboard.bankLoanRates.filters.allLoanTypes')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('dashboard.bankLoanRates.filters.allLoanTypes')}</SelectItem>
            {loanTypes.map(loanType => (
              <SelectItem key={loanType.id} value={loanType.id}>{t(loanType.nameKey)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Bank Category Filter */}
      <div className="space-y-2">
        <Label htmlFor="bankcategory-filter">{t('dashboard.bankLoanRates.filters.selectBankCategory')}</Label>
        <Select value={selectedBankCategory} onValueChange={onSelectedBankCategoryChange}>
          <SelectTrigger id="bankcategory-filter">
            <SelectValue placeholder={t('dashboard.bankLoanRates.filters.allBankCategories')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('dashboard.bankLoanRates.filters.allBankCategories')}</SelectItem>
            {BANK_CATEGORIES.map(category => (
              <SelectItem key={category} value={category}>{t(`dashboard.bankLoanRates.filters.${category.toLowerCase().replace(/\s+/g, '')}`)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      {/* Interest Rate Range Filter */}
      <div className="grid grid-cols-2 gap-2 items-end">
          <div className="space-y-2">
              <Label htmlFor="min-rate">{t('dashboard.bankLoanRates.filters.minRate')}</Label>
              <Input
                  id="min-rate"
                  type="number"
                  placeholder="e.g., 5"
                  value={minRate}
                  onChange={(e) => onMinRateChange(e.target.value)}
                  step="0.1"
              />
          </div>
          <div className="space-y-2">
              <Label htmlFor="max-rate">{t('dashboard.bankLoanRates.filters.maxRate')}</Label>
              <Input
                  id="max-rate"
                  type="number"
                  placeholder="e.g., 15"
                  value={maxRate}
                  onChange={(e) => onMaxRateChange(e.target.value)}
                  step="0.1"
              />
          </div>
      </div>
    </div>
  );
};

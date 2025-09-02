// src/components/loan-application/LoanApplicationFormSteps.tsx
"use client";

import type { Control } from "react-hook-form";
import type { LoanApplicationFormState } from "@/types";
import { useI18n } from "@/hooks/useI18n";
import { LOAN_TYPES } from "@/constants/appConstants";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UploadCloud } from "lucide-react";

type StepProps = {
  control: Control<LoanApplicationFormState & { loanType: string }>;
  t: Function; // Pass t function for translations
  formatNumber: Function; // Pass formatNumber for currency formatting
  formData?: LoanApplicationFormState & { loanType: string }; // formData for review step
};

export function PersonalDetailsStep({ control, t }: StepProps) {
  return (
    <div className="space-y-4">
      <FormField
        control={control}
        name="personalDetails.fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{t('loanApplication.personalDetailsForm.fullName')}</FormLabel>
            <FormControl>
              <Input placeholder={t('loanApplication.personalDetailsForm.fullNamePlaceholder')} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="personalDetails.email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{t('loanApplication.personalDetailsForm.email')}</FormLabel>
            <FormControl>
              <Input type="email" placeholder={t('loanApplication.personalDetailsForm.emailPlaceholder')} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="personalDetails.phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{t('loanApplication.personalDetailsForm.phone')}</FormLabel>
            <FormControl>
              <Input type="tel" placeholder={t('loanApplication.personalDetailsForm.phonePlaceholder')} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

export function IncomeDetailsStep({ control, t }: StepProps) {
  const employmentStatuses = [
    { value: "employed", labelKey: "loanApplication.incomeDetailsForm.employed" },
    { value: "self-employed", labelKey: "loanApplication.incomeDetailsForm.selfEmployed" },
    { value: "unemployed", labelKey: "loanApplication.incomeDetailsForm.unemployed" },
  ];

  return (
    <div className="space-y-4">
      <FormField
        control={control}
        name="incomeDetails.monthlyIncome"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{t('loanApplication.incomeDetailsForm.monthlyIncome')}</FormLabel>
            <FormControl>
              <Input 
                type="number" 
                placeholder={t('loanApplication.incomeDetailsForm.monthlyIncomePlaceholderINR')} 
                {...field} 
                onChange={e => field.onChange(parseFloat(e.target.value) || 0)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="incomeDetails.employmentStatus"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{t('loanApplication.incomeDetailsForm.employmentStatus')}</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder={t('loanApplication.incomeDetailsForm.employmentStatusPlaceholder')} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {employmentStatuses.map(status => (
                  <SelectItem key={status.value} value={status.value}>
                    {t(status.labelKey)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

export function ReviewSubmitStep({ t, formatNumber, formData }: StepProps) {
  if (!formData) return <div>{t('loanApplication.reviewSubmitForm.loading')}</div>;

  const { loanType, personalDetails, incomeDetails } = formData;
  const selectedLoan = LOAN_TYPES.find(lt => lt.id === loanType);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">{t('loanApplication.reviewSubmitForm.reviewDetails')}</h3>
      <div className="space-y-2 p-4 border rounded-md bg-secondary/50">
        <p><strong>{t('loanApplication.selectLoanType')}:</strong> {selectedLoan ? t(selectedLoan.nameKey) : 'N/A'}</p>
        <p><strong>{t('loanApplication.personalDetailsForm.fullName')}:</strong> {personalDetails.fullName}</p>
        <p><strong>{t('loanApplication.personalDetailsForm.email')}:</strong> {personalDetails.email}</p>
        <p><strong>{t('loanApplication.personalDetailsForm.phone')}:</strong> {personalDetails.phone}</p>
        <p><strong>{t('loanApplication.incomeDetailsForm.monthlyIncome')}:</strong> {formatNumber(incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' })}</p>
        <p><strong>{t('loanApplication.incomeDetailsForm.employmentStatus')}:</strong> {t(`loanApplication.incomeDetailsForm.${incomeDetails.employmentStatus.toLowerCase().replace('-', '')}`)}</p>
      </div>
    </div>
  );
}

export function LoanTypeStep({ control, t }: StepProps) {
  return (
    <FormField
      control={control}
      name="loanType"
      render={({ field }) => (
        <FormItem>
          <FormLabel>{t('loanApplication.selectLoanType')}</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder={t('loanApplication.selectLoanTypePlaceholder')} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {LOAN_TYPES.map(type => (
                <SelectItem key={type.id} value={type.id}>
                  {type.icon && <type.icon className="inline-block mr-2 h-4 w-4" />}
                  {t(type.nameKey)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// src/app/application-form/page.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { FileEdit } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

const FormSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h3 className="text-xl font-semibold text-primary">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border rounded-md">
      {children}
    </div>
  </section>
);

const FormField = ({ label, id, placeholder, component = "input" }: { label: string; id: string; placeholder?: string, component?: 'input' | 'textarea' }) => {
  const { t } = useI18n();
  const Component = component === 'textarea' ? Textarea : Input;
  return (
    <div className="space-y-1">
      <Label htmlFor={id} className="text-sm font-medium">{t(label)}</Label>
      <Component id={id} name={id} placeholder={placeholder ? t(placeholder) : ''} />
    </div>
  );
};


export default function ApplicationFormPage() {
  const { t } = useI18n();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission logic here
    alert(t('loanApplication.applicationSubmitted'));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <FileEdit className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('applicationForm.title')}
        </h1>
      </div>
      
      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>{t('applicationForm.formTitle')}</CardTitle>
          <CardDescription>{t('applicationForm.formDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <FormSection title={t('applicationForm.sections.personalDetails.title')}>
              <FormField label="applicationForm.sections.personalDetails.fullName" id="fullName" />
              <FormField label="applicationForm.sections.personalDetails.fatherHusbandName" id="fatherHusbandName" />
              <FormField label="applicationForm.sections.personalDetails.dob" id="dob" />
              <FormField label="applicationForm.sections.personalDetails.gender" id="gender" />
              <FormField label="applicationForm.sections.personalDetails.maritalStatus" id="maritalStatus" />
              <FormField label="applicationForm.sections.personalDetails.currentAddress" id="currentAddress" component="textarea" />
              <FormField label="applicationForm.sections.personalDetails.permanentAddress" id="permanentAddress" component="textarea" />
              <FormField label="applicationForm.sections.personalDetails.phone" id="phone" />
              <FormField label="applicationForm.sections.personalDetails.email" id="email" />
              <FormField label="applicationForm.sections.personalDetails.photo" id="photo" />
              <FormField label="applicationForm.sections.personalDetails.idNumber" id="idNumber" />
            </FormSection>

            <FormSection title={t('applicationForm.sections.employmentIncome.title')}>
              <FormField label="applicationForm.sections.employmentIncome.occupation" id="occupation" />
              <FormField label="applicationForm.sections.employmentIncome.employerName" id="employerName" />
              <FormField label="applicationForm.sections.employmentIncome.monthlyIncome" id="monthlyIncome" />
              <FormField label="applicationForm.sections.employmentIncome.additionalIncome" id="additionalIncome" />
              <FormField label="applicationForm.sections.employmentIncome.proofOfIncome" id="proofOfIncome" />
            </FormSection>

            <FormSection title={t('applicationForm.sections.financialPosition.title')}>
               <FormField label="applicationForm.sections.financialPosition.assets" id="assets" component="textarea" />
               <FormField label="applicationForm.sections.financialPosition.liabilities" id="liabilities" component="textarea" />
               <FormField label="applicationForm.sections.financialPosition.netWorth" id="netWorth" />
            </FormSection>

            <FormSection title={t('applicationForm.sections.bankDetails.title')}>
              <FormField label="applicationForm.sections.bankDetails.bankNameBranch" id="bankNameBranch" />
              <FormField label="applicationForm.sections.bankDetails.accountNumber" id="accountNumber" />
              <FormField label="applicationForm.sections.bankDetails.accountType" id="accountType" />
              <FormField label="applicationForm.sections.bankDetails.avgBalance" id="avgBalance" />
              <FormField label="applicationForm.sections.bankDetails.statementAttached" id="statementAttached" />
            </FormSection>

            <FormSection title={t('applicationForm.sections.loanRequirement.title')}>
              <FormField label="applicationForm.sections.loanRequirement.purpose" id="loanPurpose" component="textarea"/>
              <FormField label="applicationForm.sections.loanRequirement.amount" id="loanAmountNeeded" />
              <FormField label="applicationForm.sections.loanRequirement.repaymentPeriod" id="repaymentPeriod" />
              <FormField label="applicationForm.sections.loanRequirement.loanType" id="loanTypeRequired" />
            </FormSection>

             <FormSection title={t('applicationForm.sections.creditworthiness.title')}>
              <FormField label="applicationForm.sections.creditworthiness.creditScore" id="creditScore" />
              <FormField label="applicationForm.sections.creditworthiness.collateral" id="collateral" component="textarea"/>
              <FormField label="applicationForm.sections.creditworthiness.guarantor" id="guarantor" component="textarea"/>
            </FormSection>

             <FormSection title={t('applicationForm.sections.govSchemes.title')}>
               <FormField label="applicationForm.sections.govSchemes.eligibleSchemes" id="eligibleSchemes" component="textarea"/>
            </FormSection>

             <FormSection title={t('applicationForm.sections.verification.title')}>
               <FormField label="applicationForm.sections.verification.borrowerSignature" id="borrowerSignature" />
               <FormField label="applicationForm.sections.verification.communityVerification" id="communityVerification" />
               <FormField label="applicationForm.sections.verification.bankOfficerVerification" id="bankOfficerVerification" />
            </FormSection>

            <div className="flex justify-end pt-6 border-t">
              <Button type="submit" size="lg">{t('applicationForm.submitButton')}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

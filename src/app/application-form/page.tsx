// src/app/application-form/page.tsx
"use client";

import { useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";
import { FileEdit, CheckCircle, Loader2 } from 'lucide-react';
import type { ComprehensiveApplicationData, LoanTypeId } from '@/types';
import { useFirestore } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LOAN_TYPES } from '@/constants/appConstants';

const FormSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h3 className="text-xl font-semibold text-primary">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border rounded-md">
      {children}
    </div>
  </section>
);

const FormField = ({ label, id, placeholder, component = "input", value, onChange, disabled = false }: { 
  label: string; 
  id: string; 
  placeholder?: string; 
  component?: 'input' | 'textarea';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  disabled?: boolean;
}) => {
  const { t } = useI18n();
  const Component = component === 'textarea' ? Textarea : Input;
  return (
    <div className="space-y-1">
      <Label htmlFor={id} className="text-sm font-medium">{t(label)}</Label>
      <Component id={id} name={id} placeholder={placeholder ? t(placeholder) : ''} value={value} onChange={onChange} disabled={disabled} />
    </div>
  );
};


export default function ApplicationFormPage() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const db = useFirestore();

  const initialFormState: Omit<ComprehensiveApplicationData, 'submissionDate' | 'status' | 'applicationType'> = {
    personalDetails: {
      fullName: '', fatherHusbandName: '', dob: '', gender: '', maritalStatus: '', currentAddress: '', permanentAddress: '', phone: '', email: '', idNumber: ''
    },
    employmentIncome: {
      occupation: '', employerName: '', monthlyIncome: '', additionalIncome: ''
    },
    financialPosition: {
      assets: '', liabilities: '', netWorth: ''
    },
    bankDetails: {
      bankNameBranch: '', accountNumber: '', accountType: '', avgBalance: ''
    },
    loanRequirement: {
      purpose: '', amount: '', repaymentPeriod: '', loanType: 'personal' // Default value
    },
    creditworthiness: {
      creditScore: '', collateral: '', guarantor: ''
    },
    govSchemes: {
      eligibleSchemes: ''
    },
  };

  const [formData, setFormData] = useState<Omit<ComprehensiveApplicationData, 'submissionDate' | 'status' | 'applicationType'>>(initialFormState);

  const handleChange = (section: keyof typeof formData, field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [field]: value
      }
    }));
  };

   const handleSelectChange = (section: keyof typeof formData, field: string) => (value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [field]: value
      }
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!db) {
      toast({
        title: "Error",
        description: "Database not available.",
        variant: "destructive"
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const newApplication: ComprehensiveApplicationData = { 
        ...formData, 
        applicationType: 'comprehensive',
        submissionDate: new Date().toISOString(),
        status: 'pending'
      };
      
      const loanApplicationsRef = collection(db, 'loanApplications');
      await addDoc(loanApplicationsRef, newApplication);

      toast({
        title: t('loanApplication.applicationSubmitted'),
        description: t('viewApplications.saveSuccessFirestore'),
        variant: "default",
        className: "bg-accent text-accent-foreground border-accent-foreground"
      });
      setIsSubmitted(true);
      setFormData(initialFormState); // Reset form
    } catch (error) {
      console.error("Failed to save application:", error);
      toast({
        title: "Error",
        description: "Failed to save application.",
        variant: "destructive"
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center">
        <CheckCircle className="w-24 h-24 text-accent mb-4" />
        <h2 className="text-2xl font-semibold mb-2">{t('loanApplication.applicationSubmitted')}</h2>
        <p className="text-muted-foreground mb-6">{t('viewApplications.saveSuccessFirestore')}</p>
        <Button onClick={() => setIsSubmitted(false)}>{t('viewApplications.submitAnother')}</Button>
      </div>
    );
  }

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
              <FormField label="applicationForm.sections.personalDetails.fullName" id="fullName" value={formData.personalDetails.fullName} onChange={handleChange('personalDetails', 'fullName')} />
              <FormField label="applicationForm.sections.personalDetails.fatherHusbandName" id="fatherHusbandName" value={formData.personalDetails.fatherHusbandName} onChange={handleChange('personalDetails', 'fatherHusbandName')} />
              <FormField label="applicationForm.sections.personalDetails.dob" id="dob" value={formData.personalDetails.dob} onChange={handleChange('personalDetails', 'dob')} />
              <FormField label="applicationForm.sections.personalDetails.gender" id="gender" value={formData.personalDetails.gender} onChange={handleChange('personalDetails', 'gender')} />
              <FormField label="applicationForm.sections.personalDetails.maritalStatus" id="maritalStatus" value={formData.personalDetails.maritalStatus} onChange={handleChange('personalDetails', 'maritalStatus')} />
              <FormField label="applicationForm.sections.personalDetails.currentAddress" id="currentAddress" component="textarea" value={formData.personalDetails.currentAddress} onChange={handleChange('personalDetails', 'currentAddress')} />
              <FormField label="applicationForm.sections.personalDetails.permanentAddress" id="permanentAddress" component="textarea" value={formData.personalDetails.permanentAddress} onChange={handleChange('personalDetails', 'permanentAddress')} />
              <FormField label="applicationForm.sections.personalDetails.phone" id="phone" value={formData.personalDetails.phone} onChange={handleChange('personalDetails', 'phone')} />
              <FormField label="applicationForm.sections.personalDetails.email" id="email" value={formData.personalDetails.email} onChange={handleChange('personalDetails', 'email')} />
              <FormField label="applicationForm.sections.personalDetails.idNumber" id="idNumber" value={formData.personalDetails.idNumber} onChange={handleChange('personalDetails', 'idNumber')} />
            </FormSection>

            <FormSection title={t('applicationForm.sections.employmentIncome.title')}>
              <FormField label="applicationForm.sections.employmentIncome.occupation" id="occupation" value={formData.employmentIncome.occupation} onChange={handleChange('employmentIncome', 'occupation')} />
              <FormField label="applicationForm.sections.employmentIncome.employerName" id="employerName" value={formData.employmentIncome.employerName} onChange={handleChange('employmentIncome', 'employerName')} />
              <FormField label="applicationForm.sections.employmentIncome.monthlyIncome" id="monthlyIncome" value={formData.employmentIncome.monthlyIncome} onChange={handleChange('employmentIncome', 'monthlyIncome')} />
              <FormField label="applicationForm.sections.employmentIncome.additionalIncome" id="additionalIncome" value={formData.employmentIncome.additionalIncome} onChange={handleChange('employmentIncome', 'additionalIncome')} />
            </FormSection>

            <FormSection title={t('applicationForm.sections.financialPosition.title')}>
               <FormField label="applicationForm.sections.financialPosition.assets" id="assets" component="textarea" value={formData.financialPosition.assets} onChange={handleChange('financialPosition', 'assets')} />
               <FormField label="applicationForm.sections.financialPosition.liabilities" id="liabilities" component="textarea" value={formData.financialPosition.liabilities} onChange={handleChange('financialPosition', 'liabilities')} />
               <FormField label="applicationForm.sections.financialPosition.netWorth" id="netWorth" value={formData.financialPosition.netWorth} onChange={handleChange('financialPosition', 'netWorth')} />
            </FormSection>

            <FormSection title={t('applicationForm.sections.bankDetails.title')}>
              <FormField label="applicationForm.sections.bankDetails.bankNameBranch" id="bankNameBranch" value={formData.bankDetails.bankNameBranch} onChange={handleChange('bankDetails', 'bankNameBranch')} />
              <FormField label="applicationForm.sections.bankDetails.accountNumber" id="accountNumber" value={formData.bankDetails.accountNumber} onChange={handleChange('bankDetails', 'accountNumber')} />
              <FormField label="applicationForm.sections.bankDetails.accountType" id="accountType" value={formData.bankDetails.accountType} onChange={handleChange('bankDetails', 'accountType')} />
              <FormField label="applicationForm.sections.bankDetails.avgBalance" id="avgBalance" value={formData.bankDetails.avgBalance} onChange={handleChange('bankDetails', 'avgBalance')} />
            </FormSection>

            <FormSection title={t('applicationForm.sections.loanRequirement.title')}>
              <FormField label="applicationForm.sections.loanRequirement.purpose" id="loanPurpose" component="textarea" value={formData.loanRequirement.purpose} onChange={handleChange('loanRequirement', 'purpose')} />
              <FormField label="applicationForm.sections.loanRequirement.amount" id="loanAmountNeeded" value={formData.loanRequirement.amount} onChange={handleChange('loanRequirement', 'amount')} />
              <FormField label="applicationForm.sections.loanRequirement.repaymentPeriod" id="repaymentPeriod" value={formData.loanRequirement.repaymentPeriod} onChange={handleChange('loanRequirement', 'repaymentPeriod')} />
               <div className="space-y-1">
                  <Label htmlFor="loanTypeRequired" className="text-sm font-medium">{t('applicationForm.sections.loanRequirement.loanType')}</Label>
                   <Select
                      value={formData.loanRequirement.loanType}
                      onValueChange={handleSelectChange('loanRequirement', 'loanType')}
                    >
                      <SelectTrigger id="loanTypeRequired">
                        <SelectValue placeholder={t('loanApplication.selectLoanTypePlaceholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        {LOAN_TYPES.map(type => (
                          <SelectItem key={type.id} value={type.id}>
                            {t(type.nameKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
               </div>
            </FormSection>

             <FormSection title={t('applicationForm.sections.creditworthiness.title')}>
              <FormField label="applicationForm.sections.creditworthiness.creditScore" id="creditScore" value={formData.creditworthiness.creditScore} onChange={handleChange('creditworthiness', 'creditScore')} />
              <FormField label="applicationForm.sections.creditworthiness.collateral" id="collateral" component="textarea" value={formData.creditworthiness.collateral} onChange={handleChange('creditworthiness', 'collateral')} />
              <FormField label="applicationForm.sections.creditworthiness.guarantor" id="guarantor" component="textarea" value={formData.creditworthiness.guarantor} onChange={handleChange('creditworthiness', 'guarantor')} />
            </FormSection>

             <FormSection title={t('applicationForm.sections.govSchemes.title')}>
               <FormField label="applicationForm.sections.govSchemes.eligibleSchemes" id="eligibleSchemes" component="textarea" value={formData.govSchemes.eligibleSchemes} onChange={handleChange('govSchemes', 'eligibleSchemes')} />
            </FormSection>

            <div className="flex justify-end pt-6 border-t">
               <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('loanApplication.reviewSubmitForm.submitting')}
                  </>
                ) : (
                  t('applicationForm.submitButton')
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

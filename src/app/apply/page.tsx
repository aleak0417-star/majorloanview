// src/app/apply/page.tsx
"use client";

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useI18n } from '@/hooks/useI18n';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PersonalDetailsStep, IncomeDetailsStep, DocumentUploadStep, ReviewSubmitStep, LoanTypeStep } from '@/components/loan-application/LoanApplicationFormSteps';
import type { LoanApplicationFormState } from '@/types';
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, FileText, Loader2 } from 'lucide-react';

const stepsConfig = [
  { id: 'loanType', labelKey: 'loanApplication.selectLoanType', component: LoanTypeStep },
  { id: 'personalDetails', labelKey: 'loanApplication.steps.personalDetails', component: PersonalDetailsStep },
  { id: 'incomeDetails', labelKey: 'loanApplication.steps.incomeDetails', component: IncomeDetailsStep },
  { id: 'documentUpload', labelKey: 'loanApplication.steps.documentUpload', component: DocumentUploadStep },
  { id: 'reviewSubmit', labelKey: 'loanApplication.steps.reviewSubmit', component: ReviewSubmitStep },
];

// Extend Zod schema based on current step for partial validation
const getValidationSchema = (stepIndex: number, t: Function) => {
  const requiredMsg = t('formValidation.required');
  const emailMsg = t('formValidation.invalidEmail');
  const positiveNumberMsg = t('formValidation.positiveNumber');

  const loanTypeSchema = z.object({ loanType: z.string().min(1, requiredMsg) });
  const personalDetailsSchema = z.object({
    personalDetails: z.object({
      fullName: z.string().min(1, requiredMsg),
      email: z.string().email(emailMsg).min(1, requiredMsg),
      phone: z.string().min(10, requiredMsg),
    }),
  });
  const incomeDetailsSchema = z.object({
    incomeDetails: z.object({
      monthlyIncome: z.number({invalid_type_error: requiredMsg}).positive(positiveNumberMsg).min(1, requiredMsg),
      employmentStatus: z.string().min(1, requiredMsg),
    }),
  });
  const documentUploadSchema = z.object({
    documents: z.object({
      idProof: z.any().refine(file => file instanceof File, requiredMsg).optional().nullable(), 
      addressProof: z.any().refine(file => file instanceof File, requiredMsg).optional().nullable(),
    }),
  });

  switch (stepIndex) {
    case 0: return loanTypeSchema;
    case 1: return loanTypeSchema.merge(personalDetailsSchema);
    case 2: return loanTypeSchema.merge(personalDetailsSchema).merge(incomeDetailsSchema);
    case 3: return loanTypeSchema.merge(personalDetailsSchema).merge(incomeDetailsSchema).merge(documentUploadSchema);
    default: return loanTypeSchema.merge(personalDetailsSchema).merge(incomeDetailsSchema).merge(documentUploadSchema);
  }
};

export default function ApplyLoanPage() {
  const { t, formatNumber } = useI18n();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const totalSteps = stepsConfig.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const currentValidationSchema = getValidationSchema(currentStep, t);
  
  const methods = useForm<LoanApplicationFormState & { loanType: string }>({
    resolver: zodResolver(currentValidationSchema),
    mode: 'onChange', 
    defaultValues: {
      loanType: '',
      personalDetails: { fullName: '', email: '', phone: '' },
      incomeDetails: { monthlyIncome: 50000, employmentStatus: '' }, // Default income in INR
      documents: { idProof: null, addressProof: null },
    },
  });

  const { handleSubmit, trigger, getValues } = methods;

  const handleNext = async () => {
    const fieldsToValidateMapping: Record<number, any> = {
      0: "loanType",
      1: ["personalDetails.fullName", "personalDetails.email", "personalDetails.phone"],
      2: ["incomeDetails.monthlyIncome", "incomeDetails.employmentStatus"],
      3: [], // Document upload, currently not strictly validated before next
    };
    
    const fieldsToValidate = fieldsToValidateMapping[currentStep];
    let isValid = true;
    if (fieldsToValidate && fieldsToValidate.length > 0) {
        isValid = await trigger(fieldsToValidate);
    }
    
    if (isValid && currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const onSubmit = async (data: LoanApplicationFormState & { loanType: string }) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const simplifiedData = {
        ...data,
        documents: {
          idProof: data.documents.idProof?.name || null,
          addressProof: data.documents.addressProof?.name || null,
        },
        submissionDate: new Date().toISOString(),
      };
      
      const existingApplications = JSON.parse(localStorage.getItem('simpleApplications') || '[]');
      localStorage.setItem('simpleApplications', JSON.stringify([...existingApplications, simplifiedData]));

      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: t('loanApplication.applicationSubmitted'),
        description: t('viewApplications.saveSuccessSimple'),
        variant: "default",
        className: "bg-accent text-accent-foreground border-accent-foreground"
      });
    } catch (error) {
      console.error("Failed to save application:", error);
      setIsSubmitting(false);
      toast({
        title: "Error",
        description: "Failed to save application.",
        variant: "destructive"
      });
    }
  };
  
  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center">
        <CheckCircle className="w-24 h-24 text-accent mb-4" />
        <h2 className="text-2xl font-semibold mb-2">{t('loanApplication.applicationSubmitted')}</h2>
        <p className="text-muted-foreground mb-6">{t('loanApplication.applicationSubmittedDesc')}</p>
        <Button onClick={() => {
          setIsSubmitted(false);
          setCurrentStep(0);
          methods.reset();
        }}>{t('viewApplications.submitAnother')}</Button>
      </div>
    );
  }

  const CurrentStepComponent = stepsConfig[currentStep].component;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <FileText className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('loanApplication.title')}
        </h1>
      </div>

      <Card className="w-full max-w-2xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle>{t(stepsConfig[currentStep].labelKey)}</CardTitle>
          <CardDescription>Step {currentStep + 1} of {totalSteps}</CardDescription>
          <Progress value={progress} className="mt-2 h-2" />
        </CardHeader>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-6 min-h-[250px]">
              <CurrentStepComponent control={methods.control} formData={getValues()} t={t} formatNumber={formatNumber} />
            </CardContent>
            <CardFooter className="flex justify-between pt-6 border-t">
              <Button type="button" variant="outline" onClick={handlePrevious} disabled={currentStep === 0 || isSubmitting}>
                {t('loanApplication.previous')}
              </Button>
              {currentStep < totalSteps - 1 ? (
                <Button type="button" onClick={handleNext} disabled={isSubmitting}>
                  {t('loanApplication.next')}
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t('loanApplication.reviewSubmitForm.submitting')}
                    </>
                  ) : (
                    t('loanApplication.submit')
                  )}
                </Button>
              )}
            </CardFooter>
          </form>
        </FormProvider>
      </Card>
    </div>
  );
}

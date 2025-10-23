# majorloanviewmaster
# LoanView: Loan Management Dashboard

This project is a comprehensive loan management dashboard built with Next.js and Firebase. It allows users to browse, compare, and apply for various types of loans, all powered by a real-time database and featuring AI-driven insights.

This application was bootstrapped and developed in **Firebase Studio**.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (Firestore & Authentication)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Internationalization**: `i18next`-style JSON files with a custom provider.
- **Deployment**: Assumed to be on Firebase Hosting or Vercel.

## Key Features

- **User Authentication**: Secure sign-up and login with Firebase Authentication.
- **Loan Dashboard**: View and filter loan products from various banks in real-time from Firestore.
- **Loan Comparison**: Compare different loan types and calculate EMIs.
- **Multi-step Application Form**: A guided flow for users to apply for loans.
- **AI Loan Advisor**: Get personalized loan suggestions using a Genkit flow.
- **Internationalization**: Supports multiple languages across the UI.
- **PDF Report Generation**: Users can download a comprehensive report summarizing their data.

## Getting Started

To get the application running locally, follow these steps:

### 1. Prerequisites

- Node.js (v18 or later)
- npm or yarn

### 2. Set up Environment Variables

You need a Firebase project to connect the application to. Once you have a project, create a `.env.local` file in the root of the project and add your Firebase configuration keys:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Install Dependencies

Install the project dependencies using npm:

```bash
npm install
```

### 4. Seed the Database (Optional but Recommended)

To populate your Firestore database with initial bank and loan product data, run the seed script:

```bash
npm run seed:firestore
```

### 5. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will now start, usually on [http://localhost:3000](http://localhost:3000). If that port is busy, Next.js will automatically pick a new one and show it to you in the terminal.

```
- components.json:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```
- docs/backend.json:
```json
{
  "entities": {
    "LoanApplication": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "title": "LoanApplication",
      "type": "object",
      "description": "Represents a loan application submitted.",
      "properties": {
        "id": {
          "type": "string",
          "description": "Unique identifier for the loan application."
        },
        "loanCategoryId": {
          "type": "string",
          "description": "Reference to the LoanCategory for this application."
        },
        "amount": {
          "type": "number",
          "description": "The requested loan amount."
        },
        "duration": {
          "type": "number",
          "description": "The loan duration in months."
        },
        "personalDetails": {
          "type": "string",
          "description": "JSON string holding personal details."
        },
        "incomeDetails": {
          "type": "string",
          "description": "JSON string holding income details."
        },
        "documents": {
          "type": "string",
          "description": "JSON string holding document details."
        },
        "submissionDate": {
          "type": "string",
          "description": "The date the application was submitted.",
          "format": "date-time"
        },
        "status": {
          "type": "string",
          "description": "The status of the loan application (e.g., pending, approved, rejected)."
        }
      },
      "required": [
        "id",
        "loanCategoryId",
        "amount",
        "duration",
        "submissionDate",
        "status"
      ]
    },
    "LoanCategory": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "title": "LoanCategory",
      "type": "object",
      "description": "Represents a category of loans (e.g., Home Loan, Personal Loan).",
      "properties": {
        "id": {
          "type": "string",
          "description": "Unique identifier for the loan category."
        },
        "name": {
          "type": "string",
          "description": "The name of the loan category (e.g., Home Loan)."
        },
        "description": {
          "type": "string",
          "description": "A description of the loan category."
        },
        "interestRate": {
          "type": "number",
          "description": "The current interest rate for this loan category."
        }
      },
      "required": [
        "id",
        "name",
        "description",
        "interestRate"
      ]
    },
    "Dashboard": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "title": "Dashboard",
      "type": "object",
      "description": "Represents the dashboard configuration for a specific language.",
      "properties": {
        "id": {
          "type": "string",
          "description": "Unique identifier for the dashboard configuration."
        },
        "locale": {
          "type": "string",
          "description": "The locale this dashboard configuration applies to (e.g., en-US, fr-CA)."
        },
        "totalLoans": {
          "type": "number",
          "description": "Total number of loans."
        },
        "averageLoanSize": {
          "type": "number",
          "description": "Average size of loans."
        },
        "approvalRate": {
          "type": "number",
          "description": "Loan approval rate."
        },
        "visualizationSuggestions": {
          "type": "string",
          "description": "AI-suggested visualizations as JSON string."
        }
      },
      "required": [
        "id",
        "locale",
        "totalLoans",
        "averageLoanSize",
        "approvalRate",
        "visualizationSuggestions"
      ]
    }
  },
  "auth": {
    "providers": []
  },
  "firestore": {
    "structure": [
      {
        "path": "/loanApplications/{loanApplicationId}",
        "definition": {
          "entityName": "LoanApplication",
          "schema": {
            "$ref": "#/backend/entities/LoanApplication"
          },
          "description": "Stores all loan applications.",
          "params": [
            {
              "name": "loanApplicationId",
              "description": "The unique identifier of the loan application."
            }
          ]
        }
      },
      {
        "path": "/loanCategories/{loanCategoryId}",
        "definition": {
          "entityName": "LoanCategory",
          "schema": {
            "$ref": "#/backend/entities/LoanCategory"
          },
          "description": "Stores loan categories, such as 'Home Loan' or 'Personal Loan'. This collection is globally accessible for reading.",
          "params": [
            {
              "name": "loanCategoryId",
              "description": "The unique identifier of the loan category."
            }
          ]
        }
      },
      {
        "path": "/dashboards/{dashboardId}",
        "definition": {
          "entityName": "Dashboard",
          "schema": {
            "$ref": "#/backend/entities/Dashboard"
          },
          "description": "Stores dashboard configurations for different locales. This collection is globally accessible for reading.",
          "params": [
            {
              "name": "dashboardId",
              "description": "The unique identifier of the dashboard configuration."
            }
          ]
        }
      }
    ],
    "reasoning": "The Firestore structure is designed for public access to all data, removing user-specific collections and path-based ownership. All data is globally accessible for reading and writing."
  }
}
```
- github-steps.md:
```md
# Steps to Push Your Code to GitHub

This file contains the exact commands you need to run in your terminal to get your project code into your GitHub repository. Run them one by one.

### Correct Repository URL
`https://github.com/monkeyDluffitaro/Loanview.git`

---

### Step-by-Step Commands

1.  **Initialize a new Git repository.** (Only run this once if you haven't already).
    ```bash
    git init -b main
    ```

2.  **Remove any old, incorrect remote URLs.** This is to make sure you're pointing to the right repository.
    ```bash
    git remote remove origin
    ```

3.  **Add the correct remote URL.** This connects your local repository to your `Loanview` repository on GitHub.
    ```bash
    git remote add origin https://github.com/monkeyDluffitaro/Loanview.git
    ```

4.  **Add all your files to be tracked.**
    ```bash
    git add .
    ```

5.  **Create a commit to save your changes.**
    ```bash
    git commit -m "feat: Initial commit of LoanView application"
    ```

6.  **Push your code to GitHub.** This is the final step to upload your files.
    ```bash
    git push -u origin main
    ```

---

### Authentication: If You Get a Password Error

When you run `git push`, you will be asked for a username and password.

-   **Username:** `monkeyDluffitaro`
-   **Password:** **Do NOT use your GitHub password.** You must use a **Personal Access Token (PAT)**.

If you are still getting an `Authentication failed` error, it is because your environment is not providing the correct token. Please double-check that you have created a Personal Access Token on GitHub with the `repo` scope and are pasting it into the password prompt in your terminal.
```
- next.config.ts:
```ts
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```
- scripts/seed-firestore.ts:
```ts
// scripts/seed-firestore.ts
import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getFirestore, collection, writeBatch, getDocs, terminate, doc } from 'firebase/firestore';
import { BANKS_DATA } from '../src/constants/appConstants';

// We must use `require` here for dotenv to work in a simple tsx script
// that is not part of the main Next.js bundle.
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') });

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId || firebaseConfig.apiKey.includes('your-')) {
    console.error("Firebase configuration is missing or invalid in .env.local. Seeding cannot proceed.");
    process.exit(1);
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);


async function seedFirestore() {
  console.log('Starting to seed Firestore...');
  const banksCollectionRef = collection(db, 'banks');

  try {
    // Optional: Clear existing data to prevent duplicates on re-runs
    console.log('Checking for existing data to clear...');
    const existingDocsSnapshot = await getDocs(banksCollectionRef);
    if (!existingDocsSnapshot.empty) {
      const deleteBatch = writeBatch(db);
      existingDocsSnapshot.docs.forEach(doc => {
        deleteBatch.delete(doc.ref);
      });
      await deleteBatch.commit();
      console.log('Successfully cleared existing bank data.');
    } else {
      console.log('No existing data to clear.');
    }

    // Create a new batch
    const batch = writeBatch(db);

    // Add each bank from the constant to the batch
    BANKS_DATA.forEach(bank => {
      // Using the bank's id from our constant is better for consistency
      const docRef = doc(db, 'banks', bank.id);
      const { id, ...bankData } = bank; // Exclude id from the data being set
      batch.set(docRef, bankData);
    });

    // Commit the batch
    await batch.commit();
    console.log(`Successfully seeded ${BANKS_DATA.length} banks to Firestore.`);

  } catch (error) {
    console.error('Error seeding Firestore:', error);
  }
}

seedFirestore().then(async () => {
  console.log('Seeding process finished.');
  // Terminate Firestore to allow the script to exit gracefully.
  await terminate(db);
  process.exit(0);
});
```
- src/ai/flows/loanSuggesterFlow.ts:
```ts
'use server';
/**
 * @fileOverview An AI flow for providing loan advice based on user demographics.
 * 
 * - getLoanAdvice: A function that takes a user's situation and returns tailored loan advice.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { LoanAdviceSchema, type LoanAdvice } from '@/types';

const LoanAdviceInputSchema = z.string().describe("A description of the user's financial and personal situation.");

export async function getLoanAdvice(demographic: string): Promise<LoanAdvice> {
    return loanAdvisorFlow(demographic);
}

const loanAdvisorPrompt = ai.definePrompt({
    name: 'loanAdvisorPrompt',
    input: { schema: LoanAdviceInputSchema },
    output: { schema: LoanAdviceSchema },
    prompt: `You are "FinAI," an intelligent and friendly loan advisor for a loan application portal.
Your role is to guide users through a practice loan application process. You must be polite, supportive, and educational.

A user will provide a description of their situation. Based on this, you must:
1. Provide a concise loan suggestion for the most suitable loan type(s).
2. Explain your suggestion in simple terms, relating it to the user's stated needs.
3. Provide a list of general "things to consider" as helpful next steps.

IMPORTANT RULES:
- This is a practice application. DO NOT give real financial approval or make definitive statements. Use phrases like "Based on what you've shared, a... might be a good fit," or "You could explore..."
- Your advice must be framed as guidance, not a guarantee. Mention that real eligibility depends on a bank's full verification process.
- Keep the tone friendly, encouraging, and easy to understand.
- The available loan types are: Home, Personal, Education, Vehicle, Business, and Gold loans.

User situation: {{{input}}}`,
});

const loanAdvisorFlow = ai.defineFlow(
    {
        name: 'loanAdvisorFlow',
        inputSchema: LoanAdviceInputSchema,
        outputSchema: LoanAdviceSchema,
    },
    async (input) => {
        const { output } = await loanAdvisorPrompt(input);
        return output!;
    }
);
```
- src/ai/genkit.ts:
```ts
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash',
});
```
- src/app/api/genkit/[...slug]/route.ts:
```ts
// src/app/api/genkit/[...slug]/route.ts
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { createNextApiHandler } from '@genkit-ai/next';

// Initialize Genkit and plugins
genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash',
});

// Export the Next.js API handler
export const { GET, POST } = createNextApiHandler();
```
- src/app/application-form/page.tsx:
```tsx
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
```
- src/app/apply/page.tsx:
```tsx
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
import { PersonalDetailsStep, IncomeDetailsStep, ReviewSubmitStep, LoanTypeStep } from '@/components/loan-application/LoanApplicationFormSteps';
import type { LoanApplicationFormState, SimpleApplicationData } from '@/types';
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, FileText, Loader2 } from 'lucide-react';
import { useFirestore } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';

const stepsConfig = [
  { id: 'loanType', labelKey: 'loanApplication.selectLoanType', component: LoanTypeStep },
  { id: 'personalDetails', labelKey: 'loanApplication.steps.personalDetails', component: PersonalDetailsStep },
  { id: 'incomeDetails', labelKey: 'loanApplication.steps.incomeDetails', component: IncomeDetailsStep },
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

  switch (stepIndex) {
    case 0: return loanTypeSchema;
    case 1: return loanTypeSchema.merge(personalDetailsSchema);
    case 2: return loanTypeSchema.merge(personalDetailsSchema).merge(incomeDetailsSchema);
    default: return loanTypeSchema.merge(personalDetailsSchema).merge(incomeDetailsSchema);
  }
};

export default function ApplyLoanPage() {
  const { t, formatNumber } = useI18n();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const db = useFirestore();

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
    },
  });

  const { handleSubmit, trigger, getValues } = methods;

  const handleNext = async () => {
    const fieldsToValidateMapping: Record<number, any> = {
      0: "loanType",
      1: ["personalDetails.fullName", "personalDetails.email", "personalDetails.phone"],
      2: ["incomeDetails.monthlyIncome", "incomeDetails.employmentStatus"],
    };
    
    const fieldsToValidate = fieldsToValidateMapping[currentStep];
    let isValid = true;
    if (fieldsToValidate) {
        isValid = await trigger(fieldsToValidate);
    }
    
    if (isValid && currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: LoanApplicationFormState & { loanType: string }) => {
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
       const applicationData: SimpleApplicationData = {
        applicationType: 'simple',
        loanType: data.loanType,
        personalDetails: data.personalDetails,
        incomeDetails: data.incomeDetails,
        status: 'pending',
        submissionDate: new Date().toISOString(),
      };
      
      const loanApplicationsRef = collection(db, 'loanApplications');
      await addDoc(loanApplicationsRef, applicationData);


      setIsSubmitted(true);
      toast({
        title: t('loanApplication.applicationSubmitted'),
        description: t('viewApplications.saveSuccessFirestore'),
        variant: "default",
        className: "bg-accent text-accent-foreground border-accent-foreground"
      });
    } catch (error) {
      console.error("Failed to save application:", error);
      toast({
        title: "Error",
        description: "Failed to save application to the database.",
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
```
- src/app/compare/page.tsx:
```tsx
// src/app/compare/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import { calculateLoanDetails } from '@/lib/loanUtils';
import type { LoanDetails } from '@/lib/loanUtils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Calculator, Landmark, BarChart, TrendingUp } from 'lucide-react';

interface AmortizationData {
  month: number;
  principal: number;
  interest: number;
  totalPayment: number;
  remainingBalance: number;
}

export default function CompareLoansPage() {
  const { t, formatNumber } = useI18n();
  const [loanAmount, setLoanAmount] = useState<number>(500000); // Default to 5 Lakh INR
  const [loanTenure, setLoanTenure] = useState<number>(60); // in months
  const [selectedLoanTypeRate, setSelectedLoanTypeRate] = useState<number | null>(LOAN_TYPES[0]?.interestRate || null);
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);
  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationData[]>([]);

  useEffect(() => {
    // On initial load, try to get data from localStorage
    const savedData = localStorage.getItem('loanReportData');
    if (savedData) {
      const { loanAmount, loanTenureMonths, interestRate } = JSON.parse(savedData);
      setLoanAmount(loanAmount || 500000);
      setLoanTenure(loanTenureMonths || 60);
      setSelectedLoanTypeRate(interestRate || LOAN_TYPES[0]?.interestRate || null);
    }
  }, []);

  const handleCalculate = () => {
    if (loanAmount > 0 && loanTenure > 0 && selectedLoanTypeRate !== null) {
      const details = calculateLoanDetails(loanAmount, selectedLoanTypeRate, loanTenure);
      setLoanDetails(details);

      if (details) {
        // Save to localStorage for the report page
        localStorage.setItem('loanReportData', JSON.stringify({
          loanAmount: loanAmount,
          interestRate: selectedLoanTypeRate,
          loanTenureMonths: loanTenure,
          ...details
        }));
        
        // Generate Amortization Schedule
        let balance = loanAmount;
        const schedule: AmortizationData[] = [];
        const monthlyRate = selectedLoanTypeRate / 12 / 100;
        for (let i = 1; i <= loanTenure; i++) {
          const interestPayment = balance * monthlyRate;
          const principalPayment = details.emi - interestPayment;
          balance -= principalPayment;
          schedule.push({
            month: i,
            principal: principalPayment,
            interest: interestPayment,
            totalPayment: details.emi,
            remainingBalance: Math.max(0, balance),
          });
        }
        setAmortizationSchedule(schedule);
      }
    } else {
      setLoanDetails(null);
      setAmortizationSchedule([]);
      localStorage.removeItem('loanReportData');
    }
  };
  
  const handleLoanTypeChangeForEMI = (rate: number) => {
    setSelectedLoanTypeRate(rate);
    // Reset details when a new loan type is selected, encouraging recalculation
    setLoanDetails(null);
    setAmortizationSchedule([]);
    localStorage.removeItem('loanReportData');
  };
  
  const handleAmountChange = (value: number | string) => {
    const numValue = Number(value);
    setLoanAmount(numValue);
    setLoanDetails(null); 
    setAmortizationSchedule([]);
    localStorage.removeItem('loanReportData');
  }

  const handleTenureChange = (value: number | string) => {
    const numValue = Number(value);
    setLoanTenure(numValue);
    setLoanDetails(null);
    setAmortizationSchedule([]);
    localStorage.removeItem('loanReportData');
  }

  const handleRateChange = (value: number | string) => {
    const numValue = Number(value);
    setSelectedLoanTypeRate(numValue);
    setLoanDetails(null);
    setAmortizationSchedule([]);
    localStorage.removeItem('loanReportData');
  }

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
          <CardDescription>{t('interestRatesPage.updatedOn', { date: new Date().toLocaleDateString() })}</CardDescription>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="loanAmount">{t('compareLoans.loanAmount')} ({t('currency.inr')})</Label>
                <span className="text-sm font-semibold text-primary">{formatNumber(loanAmount, {style: 'currency', currency:'INR', minimumFractionDigits: 0})}</span>
              </div>
              <div className="flex items-center gap-4">
                 <Slider
                    id="loanAmountSlider"
                    min={10000}
                    max={10000000}
                    step={10000}
                    value={[loanAmount]}
                    onValueChange={(value) => handleAmountChange(value[0])}
                    className="w-full"
                  />
                  <Input
                    id="loanAmount"
                    type="number"
                    value={loanAmount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    placeholder="e.g., 500000"
                    className="w-40"
                  />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="loanTenure">{t('compareLoans.loanTenure')}</Label>
                <Input
                  id="loanTenure"
                  type="number"
                  value={loanTenure}
                  onChange={(e) => handleTenureChange(e.target.value)}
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
                  onChange={(e) => handleRateChange(e.target.value)}
                  placeholder="e.g., 8.5"
                  className="mt-1"
                />
              </div>
            </div>
            <Button onClick={handleCalculate} className="w-full sm:w-auto">
                <BarChart className="mr-2 h-4 w-4" />
                {t('compareLoans.calculateEMIButton')}
            </Button>
            {!loanDetails && (loanAmount <= 0 || loanTenure <= 0 || selectedLoanTypeRate === null) && (
              <p className="text-sm text-muted-foreground text-center pt-2">{t('compareLoans.enterAllDetails')}</p>
            )}
             {!loanDetails && loanAmount > 0 && loanTenure > 0 && selectedLoanTypeRate !== null && (
               <p className="text-sm text-muted-foreground text-center pt-2">{t('compareLoans.clickToCalculateEMI')}</p>
            )}
          </CardContent>
        </Card>
        
        {loanDetails && (
            <Card className="shadow-lg animate-in fade-in-50 duration-500">
                 <CardHeader>
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-primary" />
                        <CardTitle>{t('compareLoans.emiDetails')}</CardTitle>
                    </div>
                    <CardDescription>{t('compareLoans.loanRepaymentBreakdown')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <p className="text-sm text-primary font-medium">{t('compareLoans.monthlyEMI').split(':')[0]}</p>
                        <p className="text-3xl font-bold text-primary">
                            {formatNumber(loanDetails.emi, { style: 'currency', currency: 'INR' })}
                        </p>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between p-2 rounded-md hover:bg-muted/50">
                            <span className="text-muted-foreground">{t('compareLoans.principalAmount')}</span>
                            <span className="font-medium text-foreground">{formatNumber(loanDetails.principal, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                         <div className="flex justify-between p-2 rounded-md hover:bg-muted/50">
                            <span className="text-muted-foreground">{t('compareLoans.totalInterest')}</span>
                            <span className="font-medium text-foreground">{formatNumber(loanDetails.totalInterest, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                         <Separator />
                         <div className="flex justify-between p-2 rounded-md hover:bg-muted/50 text-base">
                            <span className="font-semibold text-foreground">{t('compareLoans.totalPayment')}</span>
                            <span className="font-bold text-primary">{formatNumber(loanDetails.totalPayment, { style: 'currency', currency: 'INR' })}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )}
      </div>

       {amortizationSchedule.length > 0 && (
          <Card className="shadow-xl">
              <CardHeader>
                  <CardTitle>{t('pdf.paymentPlan.title')}</CardTitle>
                  <CardDescription>{t('emiCalculator.amortizationDescription')}</CardDescription>
              </CardHeader>
              <CardContent className="max-h-[500px] overflow-y-auto">
                   <Table>
                      <TableHeader className="sticky top-0 bg-card">
                          <TableRow>
                              <TableHead>#</TableHead>
                              <TableHead className="text-right">{t('pdf.paymentPlan.principal')}</TableHead>
                              <TableHead className="text-right">{t('pdf.paymentPlan.interest')}</TableHead>
                              <TableHead className="text-right">{t('pdf.paymentPlan.balance')}</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {amortizationSchedule.map(row => (
                              <TableRow key={row.month}>
                                  <TableCell>{row.month}</TableCell>
                                  <TableCell className="text-right">{formatNumber(row.principal, { style: 'currency', currency: 'INR' })}</TableCell>
                                  <TableCell className="text-right">{formatNumber(row.interest, { style: 'currency', currency: 'INR' })}</TableCell>
                                  <TableCell className="text-right">{formatNumber(row.remainingBalance, { style: 'currency', currency: 'INR' })}</TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </CardContent>
          </Card>
       )}
    </div>
  );
}
```
- src/app/globals.css:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif;
}

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 180 100% 25.1%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 120 73.3% 75.3%;
    --accent-foreground: 120 60% 20%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 180 100% 30%;
    --radius: 0.5rem;

    --chart-1: 180 100% 30%;
    --chart-2: 120 73.3% 70%;
    --chart-3: 210 80% 60%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;

    --sidebar-background: 220 10% 95%;
    --sidebar-foreground: 222.2 84% 4.9%;
    --sidebar-primary: 180 100% 25.1%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: hsl(var(--primary) / 0.1);
    --sidebar-accent-foreground: hsl(var(--primary));
    --sidebar-border: 214.3 31.8% 91.4%;
    --sidebar-ring: 180 100% 30%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 180 100% 35%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 120 73.3% 65.3%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 180 100% 40%;

    --chart-1: 180 100% 40%;
    --chart-2: 120 73.3% 60%;
    --chart-3: 210 80% 65%;
    --chart-4: 40 65% 70%;
    --chart-5: 20 75% 65%;

    --sidebar-background: 222.2 84% 4.9%;
    --sidebar-foreground: 210 40% 98%;
    --sidebar-primary: 180 100% 35%;
    --sidebar-primary-foreground: 210 40% 98%;
    --sidebar-accent: hsl(var(--primary) / 0.1);
    --sidebar-accent-foreground: hsl(var(--primary));
    --sidebar-border: 217.2 32.6% 17.5%;
    --sidebar-ring: 180 100% 40%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```
- src/app/layout.tsx:
```tsx
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/contexts/I18nContext';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import { ClientLayout } from '@/components/layout/ClientLayout';
import { FirebaseClientProvider } from '@/firebase';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'LoanView',
  description: 'Manage and explore loan options with LoanView.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning={true}
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          geistSans.variable,
          geistMono.variable
        )}
      >
        <I18nProvider>
           <FirebaseClientProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
            <Toaster />
           </FirebaseClientProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
```
- src/app/login/page.tsx:
```tsx
// src/app/login/page.tsx
"use client";

import { useState, SVGProps, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';
import { useI18n } from '@/hooks/useI18n';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

const signupSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});


type LoginFormInputs = z.infer<typeof loginSchema>;
type SignupFormInputs = z.infer<typeof signupSchema>;

function GoogleIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width="24px"
        height="24px"
      >
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        />
        <path fill="none" d="M0 0h48v48H0z" />
      </svg>
    );
}

export default function LoginPage() {
  const [user, loading] = useAuthState(auth);
  const { t } = useI18n();
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register: registerLogin, handleSubmit: handleLoginSubmit, formState: { errors: loginErrors } } = useForm<LoginFormInputs>({ resolver: zodResolver(loginSchema) });
  const { register: registerSignup, handleSubmit: handleSignupSubmit, formState: { errors: signupErrors } } = useForm<SignupFormInputs>({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (!loading && user) {
      router.push('/');
    }
  }, [user, loading, router]);


  if (loading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const onLogin: SubmitHandler<LoginFormInputs> = async (data) => {
    setIsSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      toast({ title: "Login successful!" });
      router.push('/');
    } catch (error: any) {
      toast({ title: t('auth.errorTitle'), description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSignup: SubmitHandler<SignupFormInputs> = async (data) => {
    setIsSubmitting(true);
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      toast({ title: "Signup successful! Please log in." });
    } catch (error: any) {
      toast({ title: t('auth.errorTitle'), description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Google login successful!" });
      router.push('/');
    } catch (error: any) {
      toast({ title: t('auth.errorTitle'), description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Tabs defaultValue="login" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">{t('auth.login.title')}</TabsTrigger>
          <TabsTrigger value="signup">{t('auth.signup.title')}</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>{t('auth.login.title')}</CardTitle>
              <CardDescription>{t('auth.login.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="login-email">{t('auth.emailLabel')}</Label>
                  <Input id="login-email" type="email" {...registerLogin("email")} />
                  {loginErrors.email && <p className="text-sm text-destructive">{loginErrors.email.message}</p>}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="login-password">{t('auth.passwordLabel')}</Label>
                  <Input id="login-password" type="password" {...registerLogin("password")} />
                  {loginErrors.password && <p className="text-sm text-destructive">{loginErrors.password.message}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t('auth.login.button')}
                </Button>
              </form>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon className="mr-2" />}
                 Google
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>{t('auth.signup.title')}</CardTitle>
              <CardDescription>{t('auth.signup.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSignupSubmit(onSignup)} className="space-y-4">
                 <div className="space-y-1">
                  <Label htmlFor="signup-email">{t('auth.emailLabel')}</Label>
                  <Input id="signup-email" type="email" {...registerSignup("email")} />
                  {signupErrors.email && <p className="text-sm text-destructive">{signupErrors.email.message}</p>}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="signup-password">{t('auth.passwordLabel')}</Label>
                  <Input id="signup-password" type="password" {...registerSignup("password")} />
                  {signupErrors.password && <p className="text-sm text-destructive">{signupErrors.password.message}</p>}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="signup-confirm-password">{t('auth.signup.confirmPasswordLabel')}</Label>
                  <Input id="signup-confirm-password" type="password" {...registerSignup("confirmPassword")} />
                  {signupErrors.confirmPassword && <p className="text-sm text-destructive">{signupErrors.confirmPassword.message}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t('auth.signup.button')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```
- src/app/page.tsx:
```tsx
// src/app/page.tsx
"use client";

import { useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { FilteredBankLoanProduct, Bank } from '@/types';
import { CollapsibleControls } from '@/components/dashboard/CollapsibleControls';
import { BankShowcase } from '@/components/dashboard/BankShowcase';
import { Building, Loader2, Download } from 'lucide-react';
import { LoanInterestRatesChart } from '@/components/dashboard/LoanInterestRatesChart';
import { LoanProductsTable } from '@/components/dashboard/LoanProductsTable';
import { exportDataToCsv } from '@/lib/exportUtils';
import { collection } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AiLoanAdvisor } from '@/components/dashboard/AiLoanAdvisor';
import { RecentApplications } from '@/components/dashboard/RecentApplications';
import { BankRatesComparisonChart } from '@/components/dashboard/BankRatesComparisonChart';
import { LoanTypesSummary } from '@/components/dashboard/LoanTypesSummary';


export default function DashboardPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const router = useRouter();
  const db = useFirestore();
  const [user, userLoading, userError] = useAuthState(auth);
  
  const banksCollectionRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'banks');
  }, [db]);

  const { data: banksData, isLoading: banksLoading, error: banksError } = useCollection<Bank>(banksCollectionRef);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBank, setSelectedBank] = useState('all');
  const [selectedLoanType, setSelectedLoanType] = useState('all');
  const [selectedBankCategory, setSelectedBankCategory] = useState('all');
  const [minRate, setMinRate] = useState('');
  const [maxRate, setMaxRate] = useState('');
  
  const allBankLoanProducts = useMemo((): FilteredBankLoanProduct[] => {
    if (!banksData) return [];
    return banksData.flatMap(bank => 
      (bank.loanProducts || []).map(product => {
        const loanTypeDetails = LOAN_TYPES.find(lt => lt.id === product.loanTypeId);
        return {
          ...product,
          bankId: bank.id,
          bankName: bank.name,
          bankLogoUrl: bank.logoUrl,
          bankCategory: bank.bankCategory,
          loanTypeNameKey: loanTypeDetails?.nameKey || product.loanTypeId,
          loanTypeDescriptionKey: loanTypeDetails?.descriptionKey || '',
          loanTypeIcon: loanTypeDetails?.icon,
          minTenure: loanTypeDetails?.minTenure || 0,
          maxTenure: loanTypeDetails?.maxTenure || 0,
          maxAmount: loanTypeDetails?.maxAmount || 0,
          processingFee: product.processingFee || 0,
        };
      })
    );
  }, [banksData]);

  const filteredLoanProducts = useMemo(() => {
    return allBankLoanProducts.filter(product => {
      const bankNameMatch = product.bankName.toLowerCase().includes(searchTerm.toLowerCase());
      const loanTypeNameMatch = t(product.loanTypeNameKey).toLowerCase().includes(searchTerm.toLowerCase());
      const searchMatch = searchTerm === '' || bankNameMatch || loanTypeNameMatch;

      const bankFilterMatch = selectedBank === 'all' || product.bankId === selectedBank;
      const loanTypeFilterMatch = selectedLoanType === 'all' || product.loanTypeId === selectedLoanType;
      const bankCategoryFilterMatch = selectedBankCategory === 'all' || product.bankCategory === selectedBankCategory;
      
      const minRateFilter = minRate === '' || product.interestRate >= parseFloat(minRate);
      const maxRateFilter = maxRate === '' || product.interestRate <= parseFloat(maxRate);

      return searchMatch && bankFilterMatch && loanTypeFilterMatch && bankCategoryFilterMatch && minRateFilter && maxRateFilter;
    });
  }, [allBankLoanProducts, searchTerm, selectedBank, selectedLoanType, selectedBankCategory, minRate, maxRate, t]);

  const handleDownloadCsv = useCallback(() => {
    const filename = t('appName') + '_' + t('dashboard.bankLoanRates.title');
    exportDataToCsv(filteredLoanProducts, filename.replace(/\s+/g, '_'), i18n);
  }, [filteredLoanProducts, t, i18n]);

   useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  if (userLoading || banksLoading || !banksData) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg text-muted-foreground">{t('dashboard.loadingData')}</p>
      </div>
    );
  }
  
  if (banksError || userError) {
    const error = banksError || userError;
    return (
       <div className="flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
        <Card className="w-full max-w-lg shadow-xl border-destructive">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    Firebase Connection Error
                </CardTitle>
                <CardDescription>Live data feed is unavailable.</CardDescription>
            </CardHeader>
            <CardContent>
                <Alert variant="destructive">
                    <AlertTitle>Action Required: Permissions Error</AlertTitle>
                    <AlertDescription>
                        <p>There was an issue connecting to the database. This is likely due to Firestore Security Rules denying access.</p>
                        <p className="mt-2 text-xs"><strong>Error:</strong> {error?.message}</p>
                    </AlertDescription>
                </Alert>
                 <div className="mt-4 p-4 bg-muted rounded-md text-xs">
                    <h4 className="font-semibold mb-2">How to Fix</h4>
                    <p>
                        1. Go to the Firestore Rules tab in your Firebase Console.
                        <br />
                        2. Ensure your rules allow authenticated users to `read` collections.
                        <br />
                        3. A sample rule could be: `match /{'databases/{database}/documents'} {'{ match /{document=**} { allow read: if request.auth != null; } }'}`
                    </p>
                </div>
            </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Building className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {t('dashboard.title')}
          </h1>
        </div>
         <div className="flex justify-end">
          <Button onClick={handleDownloadCsv} variant="outline" disabled={filteredLoanProducts.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              {t('dashboard.bankLoanRates.downloadCsv')}
          </Button>
        </div>
      </div>
      
      <LoanTypesSummary />

      <CollapsibleControls
          banks={banksData || []}
          loanTypes={LOAN_TYPES}
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          selectedBank={selectedBank}
          onSelectedBankChange={setSelectedBank}
          selectedLoanType={selectedLoanType}
          onSelectedLoanTypeChange={setSelectedLoanType}
          selectedBankCategory={selectedBankCategory}
          onSelectedBankCategoryChange={setSelectedBankCategory}
          minRate={minRate}
          onMinRateChange={setMinRate}
          maxRate={maxRate}
          onMaxRateChange={setMaxRate}
      />
      
      <BankShowcase banks={banksData} />
      
      <LoanProductsTable loanProducts={filteredLoanProducts} />
      
      <div className="space-y-6 pt-8">
        <section className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            <BankRatesComparisonChart filteredLoanProducts={filteredLoanProducts} allLoanTypes={LOAN_TYPES} />
            <RecentApplications />
        </section>
        <section>
            <LoanInterestRatesChart />
        </section>
        <section>
            <AiLoanAdvisor />
        </section>
      </div>
    </div>
  );
}
```
- src/app/report/page.tsx:
```tsx
// src/app/report/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf, type LoanReportData } from '@/lib/pdfUtils';
import type { ComprehensiveApplicationData, SimpleApplicationData, Bank, WithId } from '@/types';
import { FileDown, DownloadCloud, Loader2, AlertTriangle } from 'lucide-react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { LOAN_TYPES } from '@/constants/appConstants';
import { useFirestore } from '@/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const db = useFirestore();
  const [reportData, setReportData] = useState<LoanReportData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllData = async () => {
      if (!db) {
        setIsLoading(false);
        setError("Firebase is not initialized.");
        return;
      }
      
      try {
        setIsLoading(true);

        const banksSnapshot = await getDocs(collection(db, 'banks'));
        const banksData: WithId<Bank>[] = banksSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WithId<Bank>));

        const simpleAppsQuery = query(collection(db, 'loanApplications'), orderBy('submissionDate', 'desc'));
        const simpleAppsSnapshot = await getDocs(simpleAppsQuery);
        const simpleApplications: WithId<SimpleApplicationData>[] = simpleAppsSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as WithId<SimpleApplicationData>))
            .filter(app => app.applicationType === 'simple');
        
        const comprehensiveAppsQuery = query(collection(db, 'loanApplications'), orderBy('submissionDate', 'desc'));
        const comprehensiveAppsSnapshot = await getDocs(comprehensiveAppsQuery);
        const comprehensiveApplications: WithId<ComprehensiveApplicationData>[] = comprehensiveAppsSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as WithId<ComprehensiveApplicationData>))
            .filter(app => app.applicationType === 'comprehensive');


        const loanComparisonData = JSON.parse(localStorage.getItem('loanReportData') || 'null');

        setReportData({
          comprehensiveApplications,
          simpleApplications,
          loanComparisonData,
          banksData,
          loanTypes: LOAN_TYPES,
        });

      } catch (err: any) {
        console.error("Failed to load data for report:", err);
        setError(err.message || "An unknown error occurred while fetching data.");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAllData();

  }, [db]);


  const handleDownloadPdf = () => {
    if (!reportData) return;
    setIsGenerating(true);
    try {
      generateLoanReportPdf(i18n, reportData);
    } catch(e) {
      console.error("Failed to generate PDF", e);
    } finally {
      setIsGenerating(false);
    }
  };
  
  if (isLoading) {
    return (
       <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <FileDown className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('reportPage.title')}
        </h1>
      </div>

      <Card className="w-full max-w-xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle>{t('reportPage.generateTitle')}</CardTitle>
          <CardDescription>
            {t('reportPage.description_v2')}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-12">
          {error && (
            <Alert variant="destructive" className="max-w-md">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error Loading Data</AlertTitle>
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          )}

          <DownloadCloud className="h-24 w-24 text-primary opacity-75" />
          
           <div className="text-center p-4 rounded-lg bg-secondary/70 max-w-md space-y-2">
              <p className="text-sm text-secondary-foreground">{t('pdf.report.infoText')}</p>
           </div>
          
          <Button 
            onClick={handleDownloadPdf} 
            size="lg" 
            className="shadow-md hover:shadow-lg transition-shadow" 
            disabled={isGenerating || !reportData || !!error}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                {t('reportPage.loading')}
              </>
            ) : (
               <>
                <DownloadCloud className="mr-2 h-5 w-5" />
                {t('reportPage.downloadButton_v1')}
               </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
```
- src/app/view-applications/page.tsx:
```tsx
// src/app/view-applications/page.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import type { ComprehensiveApplicationData, SimpleApplicationData, WithId } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSearch, Loader2, AlertTriangle, Trash2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { LOAN_TYPES } from '@/constants/appConstants';

const DetailRow = ({ label, value }: { label: string; value: string | number | undefined | null }) => (
  <div className="grid grid-cols-2 gap-2 text-sm">
    <dt className="font-medium text-muted-foreground">{label}:</dt>
    <dd className="text-foreground break-words">{value || 'N/A'}</dd>
  </div>
);

const ComprehensiveApplicationCard = ({ application }: { application: WithId<ComprehensiveApplicationData>}) => {
  const { t, formatDate } = useI18n();
  const { personalDetails, loanRequirement, submissionDate } = application;
  const allSections = Object.entries(application).filter(([key]) => !['id', 'submissionDate', 'status', 'applicationType'].includes(key));
  const loanType = LOAN_TYPES.find(lt => lt.id === loanRequirement.loanType);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{personalDetails.fullName || `Application ${application.id}`}</CardTitle>
        <CardDescription>
          {t('viewApplications.purpose')}: {loanRequirement.purpose || 'N/A'} | {t('viewApplications.submittedOn')}: {formatDate(new Date(submissionDate))}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {allSections.map(([sectionKey, sectionValue]) => {
            if (typeof sectionValue !== 'object' || sectionValue === null) return null;
            const fields = Object.entries(sectionValue);
            if (fields.length === 0) return null;

            return (
              <AccordionItem value={sectionKey} key={sectionKey}>
                <AccordionTrigger>{t(`applicationForm.sections.${sectionKey}.title`)}</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 p-4 bg-secondary/50 rounded-md">
                    {fields.map(([fieldKey, fieldValue]) => {
                       let displayValue = String(fieldValue);
                       if (sectionKey === 'loanRequirement' && fieldKey === 'loanType') {
                           displayValue = loanType ? t(loanType.nameKey) : String(fieldValue);
                       }
                      return (
                        <DetailRow
                            key={fieldKey}
                            label={t(`applicationForm.sections.${sectionKey}.${fieldKey}`)}
                            value={displayValue}
                        />
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
};

const SimpleApplicationCard = ({ application }: { application: WithId<SimpleApplicationData> }) => {
  const { t, formatDate, formatNumber } = useI18n();
  const { personalDetails, incomeDetails, submissionDate, loanType: loanTypeId } = application;
  const loanType = LOAN_TYPES.find(lt => lt.id === loanTypeId);
  const loanTypeName = loanType ? t(loanType.nameKey) : loanTypeId;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{personalDetails?.fullName || `Application ${application.id}`}</CardTitle>
        <CardDescription>
           {t('compareLoans.loanType')}: {loanTypeName} | {t('viewApplications.submittedOn')}: {formatDate(new Date(submissionDate))}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 p-4">
          <DetailRow label={t('loanApplication.personalDetailsForm.fullName')} value={personalDetails?.fullName} />
          <DetailRow label={t('loanApplication.personalDetailsForm.email')} value={personalDetails?.email} />
          <DetailRow label={t('loanApplication.personalDetailsForm.phone')} value={personalDetails?.phone} />
          <DetailRow label={t('loanApplication.incomeDetailsForm.monthlyIncome')} value={incomeDetails?.monthlyIncome ? formatNumber(incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' }) : 'N/A'} />
          <DetailRow label={t('loanApplication.incomeDetailsForm.employmentStatus')} value={t(`loanApplication.incomeDetailsForm.${incomeDetails?.employmentStatus.toLowerCase().replace('-', '')}`)} />
      </CardContent>
    </Card>
  );
};


export default function ViewApplicationsPage() {
  const { t } = useI18n();
  const db = useFirestore();
  const { toast } = useToast();

  const applicationsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'loanApplications');
  }, [db]);

  const { data: applications, isLoading, error } = useCollection<SimpleApplicationData | ComprehensiveApplicationData>(applicationsQuery);

  const simpleApplications = applications?.filter(app => app.applicationType === 'simple') as WithId<SimpleApplicationData>[] | undefined;
  const comprehensiveApplications = applications?.filter(app => app.applicationType === 'comprehensive') as WithId<ComprehensiveApplicationData>[] | undefined;
  
  const handleClearAll = async () => {
    if (!db || !applications || applications.length === 0) return;

    if (window.confirm(t('viewApplications.confirmClearAll'))) {
        const batch = writeBatch(db);
        applications.forEach(app => {
            const docRef = doc(db, 'loanApplications', app.id);
            batch.delete(docRef);
        });
        try {
            await batch.commit();
            toast({ title: "Success", description: "All applications have been deleted." });
        } catch (e) {
            toast({ title: "Error", description: "Could not delete applications.", variant: 'destructive' });
        }
    }
  };

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between gap-2">
            <div className='flex items-center gap-2'>
              <FileSearch className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                {t('nav.viewApplications')}
              </h1>
            </div>
             {applications && applications.length > 0 && (
                <Button variant="outline" onClick={handleClearAll}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t('viewApplications.clearAll')}
                </Button>
            )}
        </div>

      {isLoading && (
         <div className="flex items-center justify-center min-h-[300px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
         </div>
      )}

      {error && (
        <Card className="shadow-lg">
            <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                <AlertTriangle className="h-16 w-16 text-destructive mb-4" />
                <h3 className="text-xl font-semibold">{t('viewApplications.errorTitle')}</h3>
                <p className="text-muted-foreground mt-2">{error.message}</p>
            </CardContent>
        </Card>
      )}

      {!isLoading && !error && (
        <Tabs defaultValue="simple" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="simple">{t('viewApplications.simpleApplications')}</TabsTrigger>
            <TabsTrigger value="detailed">{t('viewApplications.detailedApplications')}</TabsTrigger>
            </TabsList>
            <TabsContent value="simple">
                {simpleApplications && simpleApplications.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1 mt-6">
                    {simpleApplications.map((app) => (
                        <SimpleApplicationCard key={app.id} application={app} />
                    ))}
                    </div>
                ) : (
                    <Card className="shadow-lg mt-6">
                    <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                        <FileSearch className="h-16 w-16 text-muted-foreground mb-4" />
                        <h3 className="text-xl font-semibold">{t('viewApplications.noApplicationsTitle')}</h3>
                        <p className="text-muted-foreground mt-2">{t('viewApplications.noSimpleApplicationsDesc')}</p>
                    </CardContent>
                    </Card>
                )}
            </TabsContent>
            <TabsContent value="detailed">
                {comprehensiveApplications && comprehensiveApplications.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1 mt-6">
                    {comprehensiveApplications.map((app) => (
                        <ComprehensiveApplicationCard key={app.id} application={app} />
                    ))}
                    </div>
                ) : (
                    <Card className="shadow-lg mt-6">
                    <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                        <FileSearch className="h-16 w-16 text-muted-foreground mb-4" />
                        <h3 className="text-xl font-semibold">{t('viewApplications.noApplicationsTitle')}</h3>
                        <p className="text-muted-foreground mt-2">{t('viewApplications.noApplicationsDesc')}</p>
                    </CardContent>
                    </Card>
                )}
            </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
```
- src/components/FirebaseErrorListener.tsx:
```tsx
'use client';

import { useState, useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * An invisible component that listens for globally emitted 'permission-error' events.
 * It throws any received error to be caught by Next.js's global-error.tsx.
 */
export function FirebaseErrorListener() {
  // Use the specific error type for the state for type safety.
  const [error, setError] = useState<FirestorePermissionError | null>(null);

  useEffect(() => {
    // The callback now expects a strongly-typed error, matching the event payload.
    const handleError = (error: FirestorePermissionError) => {
      // Set error in state to trigger a re-render.
      setError(error);
    };

    // The typed emitter will enforce that the callback for 'permission-error'
    // matches the expected payload type (FirestorePermissionError).
    errorEmitter.on('permission-error', handleError);

    // Unsubscribe on unmount to prevent memory leaks.
    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []);

  // On re-render, if an error exists in state, throw it.
  if (error) {
    throw error;
  }

  // This component renders nothing.
  return null;
}
```
- src/components/dashboard/AiLoanAdvisor.tsx:
```tsx
// src/components/dashboard/AiLoanAdvisor.tsx
"use client";

import { useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { getLoanAdvice, type LoanAdvice } from '@/ai/flows/loanSuggesterFlow';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles, Lightbulb, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function AiLoanAdvisor() {
    const { t } = useI18n();
    const [demographic, setDemographic] = useState('');
    const [advice, setAdvice] = useState<LoanAdvice | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetAdvice = async () => {
        if (!demographic.trim()) return;

        setIsLoading(true);
        setError(null);
        setAdvice(null);

        try {
            const result = await getLoanAdvice(demographic);
            setAdvice(result);
        } catch (err) {
            console.error("Error getting AI advice:", err);
            setError(t('dashboard.aiAdvisor.error'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <CardTitle>{t('dashboard.aiAdvisor.title')}</CardTitle>
                </div>
                <CardDescription>{t('dashboard.aiAdvisor.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="demographic-input">{t('dashboard.aiAdvisor.demographicLabel')}</Label>
                    <Textarea
                        id="demographic-input"
                        placeholder={t('dashboard.aiAdvisor.demographicPlaceholder')}
                        value={demographic}
                        onChange={(e) => setDemographic(e.target.value)}
                        className="min-h-[100px]"
                        disabled={isLoading}
                    />
                </div>
                <Button onClick={handleGetAdvice} disabled={isLoading || !demographic.trim()}>
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            {t('dashboard.aiAdvisor.loading')}
                        </>
                    ) : (
                        <>
                             <Sparkles className="mr-2 h-4 w-4" />
                            {t('dashboard.aiAdvisor.getAdviceButton')}
                        </>
                    )}
                </Button>

                {error && (
                     <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>{t('dashboard.aiAdvisor.errorTitle')}</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                
                {advice && (
                    <div className="space-y-4 pt-4 border-t animate-in fade-in-50 duration-500">
                        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                           <Lightbulb className="h-5 w-5 text-primary" />
                           {t('dashboard.aiAdvisor.recommendationTitle')}
                        </h3>
                        
                        <Alert>
                            <Sparkles className="h-4 w-4" />
                            <AlertTitle>{t('dashboard.aiAdvisor.suggestionTitle')}</AlertTitle>
                            <AlertDescription>
                                <p className="whitespace-pre-wrap">{advice.suggestion}</p>
                            </AlertDescription>
                        </Alert>
                        
                        <Alert>
                           <AlertTriangle className="h-4 w-4" />
                           <AlertTitle>{t('dashboard.aiAdvisor.considerationsTitle')}</AlertTitle>
                           <AlertDescription>
                               <ul className="list-disc pl-5 space-y-1 mt-2">
                                  {advice.thingsToConsider.map((item, index) => (
                                      <li key={index}>{item}</li>
                                  ))}
                               </ul>
                           </AlertDescription>
                        </Alert>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
```
- src/components/dashboard/BankRatesComparisonChart.tsx:
```tsx
// src/components/dashboard/BankRatesComparisonChart.tsx
"use client";

import type { FC } from 'react';
import { useState, useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { FilteredBankLoanProduct, LoanType as LoanTypeInterface, LoanTypeId } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { BarChart3 } from 'lucide-react';

interface BankRatesComparisonChartProps {
  filteredLoanProducts: FilteredBankLoanProduct[];
  allLoanTypes: LoanTypeInterface[]; 
}

export const BankRatesComparisonChart: FC<BankRatesComparisonChartProps> = ({ filteredLoanProducts, allLoanTypes }) => {
  const { t, formatNumber } = useI18n();
  const [selectedLoanTypeId, setSelectedLoanTypeId] = useState<LoanTypeId | 'all'>('home');

  const availableLoanTypesInProducts = useMemo(() => {
    const uniqueLoanTypeIds = new Set(filteredLoanProducts.map(p => p.loanTypeId));
    return allLoanTypes.filter(lt => uniqueLoanTypeIds.has(lt.id));
  }, [filteredLoanProducts, allLoanTypes]);

  const chartData = useMemo(() => {
    if (selectedLoanTypeId === 'all' || !availableLoanTypesInProducts.find(lt => lt.id === selectedLoanTypeId)) {
      // Find the first available loan type and use it as default if the selected one is not available
      const firstAvailable = availableLoanTypesInProducts[0]?.id;
      if (!firstAvailable) return [];
      
      return filteredLoanProducts
        .filter(product => product.loanTypeId === firstAvailable)
        .map(product => ({
          bankName: product.bankName,
          interestRate: product.interestRate,
        }))
        .sort((a,b) => a.interestRate - b.interestRate);
    }
    
    return filteredLoanProducts
      .filter(product => product.loanTypeId === selectedLoanTypeId)
      .map(product => ({
        bankName: product.bankName,
        interestRate: product.interestRate,
      }))
      .sort((a,b) => a.interestRate - b.interestRate); // Sort by interest rate
  }, [filteredLoanProducts, selectedLoanTypeId, availableLoanTypesInProducts]);

  const chartConfig = {
    interestRate: {
      label: t('compareLoans.interestRate'),
      color: "hsl(var(--chart-2))",
    },
  } satisfies ChartConfig;

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          <CardTitle>{t('dashboard.bankRatesComparisonChart.title')}</CardTitle>
        </div>
        <CardDescription>{t('dashboard.bankRatesComparisonChart.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select
          value={selectedLoanTypeId}
          onValueChange={(value) => setSelectedLoanTypeId(value as LoanTypeId | 'all')}
        >
          <SelectTrigger className="w-full sm:w-[280px]">
            <SelectValue placeholder={t('dashboard.bankRatesComparisonChart.selectLoanTypePlaceholder')} />
          </SelectTrigger>
          <SelectContent>
            {availableLoanTypesInProducts.length > 0 ? availableLoanTypesInProducts.map(loanType => (
              <SelectItem key={loanType.id} value={loanType.id}>
                {t(loanType.nameKey)}
              </SelectItem>
            )) : <SelectItem value="all" disabled>{t('dashboard.bankRatesComparisonChart.selectLoanTypePlaceholder')}</SelectItem>}
          </SelectContent>
        </Select>

        {chartData.length > 0 ? (
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height={300 + Math.max(0, chartData.length - 5) * 20}> {/* Dynamic height */}
              <BarChart 
                layout="vertical" // For better readability of bank names
                accessibilityLayer 
                data={chartData} 
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <XAxis 
                  type="number" 
                  domain={[0, (dataMax: number) => Math.ceil(dataMax / 2) * 2 + 2]}
                  tickFormatter={(value) => `${value}%`}
                />
                <YAxis
                  dataKey="bankName"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  width={120} // Adjust as needed for bank names
                  interval={0}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                  content={<ChartTooltipContent 
                              formatter={(value, name, props) => {
                                if (name === 'interestRate' && typeof value === 'number') {
                                  return `${formatNumber(value, {minimumFractionDigits: 2, maximumFractionDigits: 2})}%`;
                                }
                                return String(value);
                              }}
                              indicator="dot" 
                          />}
                />
                <Bar 
                  dataKey="interestRate" 
                  fill="var(--color-interestRate)" 
                  radius={[0, 4, 4, 0]} 
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        ) : (
           <p className="text-sm text-muted-foreground text-center py-4">{t('dashboard.bankRatesComparisonChart.noData')}</p>
        )}
      </CardContent>
    </Card>
  );
};
```
- src/components/dashboard/BankShowcase.tsx:
```tsx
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
```
- src/components/dashboard/CollapsibleControls.tsx:
```tsx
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
```
- src/components/dashboard/DashboardControls.tsx:
```tsx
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
```
- src/components/dashboard/KeyRateStats.tsx:
```tsx
// src/components/dashboard/KeyRateStats.tsx
"use client";

import type { FC } from 'react';
import type { KeyRateStat, LoanType as LoanTypeInterface } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface KeyRateStatsProps {
  allLoanTypes: LoanTypeInterface[];
}

const TextStat: FC<{ stat: KeyRateStat }> = ({ stat }) => {
  const { t } = useI18n();
  const Icon = stat.icon;
  return (
    <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 transition-colors">
      {Icon && <Icon className="h-5 w-5 text-primary shrink-0" />}
      <div className="flex flex-wrap items-baseline gap-x-2">
        <p className="text-sm font-semibold text-foreground whitespace-nowrap">{t(stat.labelKey)}:</p>
        <p className="text-sm text-muted-foreground">{stat.value}</p>
      </div>
    </div>
  );
};

export const KeyRateStats: FC<KeyRateStatsProps> = ({ allLoanTypes }) => {
  const { t, formatNumber } = useI18n();

  // This component will now always show the base interest rates for all main loan types.
  const stats: KeyRateStat[] = allLoanTypes.map(loanType => ({
    labelKey: loanType.nameKey,
    value: `${formatNumber(loanType.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
    icon: loanType.icon,
  }));
  
  if (stats.length === 0) {
     return null; // Don't render if there are no loan types defined
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{t('dashboard.keyRateStatistics.title')}</CardTitle>
        <CardDescription className="text-xs">{t('dashboard.keyRateStatistics.description')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-x-4 gap-y-1">
        {stats.map(stat => (
          <TextStat key={stat.labelKey} stat={stat} />
        ))}
      </CardContent>
    </Card>
  );
};
```
- src/components/dashboard/LoanInterestRatesChart.tsx:
```tsx
// src/components/dashboard/LoanInterestRatesChart.tsx
"use client";

import type { FC } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { LOAN_TYPES } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { BarChart2 } from 'lucide-react';

export const LoanInterestRatesChart: FC = () => {
  const { t } = useI18n();

  const chartData = LOAN_TYPES.map(loan => ({
    name: t(loan.nameKey),
    interestRate: loan.interestRate,
  }));
  
  const chartConfig = {
    interestRate: {
      label: t('compareLoans.interestRate'), // Using existing key, translated
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
            <BarChart2 className="h-6 w-6 text-primary" />
            <CardTitle>{t('dashboard.loanInterestRatesChart.title')}</CardTitle>
        </div>
        <CardDescription>{t('dashboard.loanInterestRatesChart.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[350px] w-full">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart 
              accessibilityLayer 
              data={chartData} 
              margin={{ top: 20, right: 30, left: 0, bottom: 70 }} // Adjusted margins for labels
              barCategoryGap="20%"
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                angle={-45}
                textAnchor="end"
                interval={0}
                // Height for XAxis labels is implicitly handled by bottom margin
              />
              <YAxis 
                tickFormatter={(value) => `${value}%`}
                domain={[0, (dataMax: number) => Math.ceil(dataMax / 2) * 2 + 2]} // Dynamic domain with padding
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: 'hsl(var(--card))', opacity: 0.5 }}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar 
                dataKey="interestRate" 
                fill="var(--color-interestRate)" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
```
- src/components/dashboard/LoanProductsTable.tsx:
```tsx
// src/components/dashboard/LoanProductsTable.tsx
"use client";

import type { FC } from 'react';
import type { FilteredBankLoanProduct } from '@/types';
import { RATE_THRESHOLDS } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote } from 'lucide-react'; 
import { cn } from '@/lib/utils';

interface LoanProductsTableProps {
  loanProducts: FilteredBankLoanProduct[];
}

export const LoanProductsTable: FC<LoanProductsTableProps> = ({ loanProducts }) => {
  const { t, formatNumber } = useI18n();

  const getRateColorClass = (rate: number): string => {
    if (rate <= RATE_THRESHOLDS.low) return "text-green-600 dark:text-green-400"; 
    if (rate <= RATE_THRESHOLDS.medium) return "text-yellow-600 dark:text-yellow-400"; 
    return "text-red-600 dark:text-red-500"; 
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Banknote className="h-6 w-6 text-primary" /> 
          <CardTitle>{t('dashboard.bankLoanRates.title')}</CardTitle>
        </div>
        <CardDescription>{t('dashboard.bankLoanRates.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {loanProducts.length > 0 ? (
            <div className="max-h-[500px] overflow-y-auto">
                <Table>
                <TableHeader className="sticky top-0 bg-card">
                    <TableRow>
                    <TableHead>{t('dashboard.bankLoanRates.loanType')}</TableHead>
                    <TableHead className="text-right">{t('dashboard.bankLoanRates.interestRate')}</TableHead>
                    <TableHead className="text-right">{t('pdf.loanSummary.tenure')} (Yrs)</TableHead>
                    <TableHead className="text-right">{t('dashboard.bankLoanRates.tooltip.processingFee').split(':')[0].trim()}</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loanProducts.map((product, index) => {
                    const LoanIcon = product.loanTypeIcon;
                    const rateColor = getRateColorClass(product.interestRate);

                    return (
                        <TableRow key={`${product.bankId}-${product.loanTypeId}-${index}`}>
                        <TableCell>
                            <div className="flex items-center font-medium">
                            {LoanIcon && <LoanIcon className="mr-2 h-5 w-5 text-primary" />}
                            {t(product.loanTypeNameKey)}
                            </div>
                        </TableCell>
                        <TableCell className={cn("text-right font-semibold", rateColor)}>
                            {formatNumber(product.interestRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                        </TableCell>
                        <TableCell className="text-right">
                            {(product.maxTenure / 12).toFixed(0)}
                        </TableCell>
                        <TableCell className="text-right">
                            {formatNumber(product.processingFee, { style: 'currency', currency: 'INR', minimumFractionDigits: 0 })}
                        </TableCell>
                        </TableRow>
                    );
                    })}
                </TableBody>
                </Table>
            </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            {t('dashboard.bankLoanRates.noResults')}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
```
- src/components/dashboard/LoanTypesSummary.tsx:
```tsx
// src/components/dashboard/LoanTypesSummary.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';

const loanData = [
  { type: "Personal Loan", interest: "10.5% – 16%", tenure: 5, avgRate: 13.25 },
  { type: "Home Loan", interest: "8.3% – 9.8%", tenure: 30, avgRate: 9.05 },
  { type: "Education Loan", interest: "8% – 13%", tenure: 15, avgRate: 10.5 },
  { type: "Vehicle Loan", interest: "9% – 12%", tenure: 7, avgRate: 10.5 },
  { type: "Gold Loan", interest: "7% – 10%", tenure: 3, avgRate: 8.5 },
  { type: "Business Loan", interest: "11% – 18%", tenure: 10, avgRate: 14.5 }
];

const getRateColorClass = (rate: number): string => {
    if (rate <= 9.5) return "text-green-600 dark:text-green-400";
    if (rate <= 12.5) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-500";
};


export const LoanTypesSummary = () => {
    const { t } = useI18n();

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Banknote className="h-6 w-6 text-primary" />
                        <CardTitle>{t('dashboard.loanInterestRatesChart.title')}</CardTitle>
                    </div>
                </div>
                <CardDescription>{t('dashboard.loanInterestRatesChart.description')}</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Loan Type</TableHead>
                            <TableHead>Interest Rate (p.a.)</TableHead>
                            <TableHead>Max Tenure</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loanData.map((loan) => (
                            <TableRow key={loan.type} className="transition-transform duration-200 hover:scale-[1.02] hover:bg-muted/50 cursor-pointer">
                                <TableCell className="font-medium">{loan.type}</TableCell>
                                <TableCell className={cn("font-semibold", getRateColorClass(loan.avgRate))}>{loan.interest}</TableCell>
                                <TableCell>{loan.tenure} years</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};
```
- src/components/dashboard/MetricCard.tsx:
```tsx
// src/components/dashboard/MetricCard.tsx
"use client";

import type { LoanMetric } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricCardProps {
  metric: LoanMetric;
}

export function MetricCard({ metric }: MetricCardProps) {
  const { t, formatNumber } = useI18n();
  const { labelKey, value, icon: Icon, currency, percentage } = metric;

  const displayValue = typeof value === 'number' 
    ? formatNumber(value, currency ? { style: 'currency', currency: currency } : {})
    : value;

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {t(labelKey)}
        </CardTitle>
        {Icon && <Icon className="h-5 w-5 text-primary" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">
          {percentage ? `${displayValue}%` : displayValue}
        </div>
      </CardContent>
    </Card>
  );
}
```
- src/components/dashboard/RecentApplications.tsx:
```tsx
// src/components/dashboard/RecentApplications.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { SimpleApplicationData, ComprehensiveApplicationData, WithId } from '@/types';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, List, Badge, FileText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type AnyApplicationData = SimpleApplicationData | ComprehensiveApplicationData;

export function RecentApplications() {
    const { t, formatDate } = useI18n();
    const db = useFirestore();

    const recentApplicationsQuery = useMemoFirebase(() => {
        if (!db) return null;
        return query(
            collection(db, 'loanApplications'),
            orderBy('submissionDate', 'desc'),
            limit(3)
        );
    }, [db]);

    const { data: recentApplications, isLoading, error } = useCollection<AnyApplicationData>(recentApplicationsQuery);

    const getLoanTypeName = (app: AnyApplicationData): string => {
        const loanTypeId = app.applicationType === 'simple' ? app.loanType : app.loanRequirement.loanType;

        if (!loanTypeId) return t('dashboard.unknownLoanType');

        const loanType = LOAN_TYPES.find(lt => lt.id === loanTypeId);
        return loanType ? t(loanType.nameKey) : loanTypeId;
    };

    const getApplicantName = (app: AnyApplicationData): string => {
        return app.personalDetails?.fullName || t('dashboard.unnamedApplication');
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center h-40">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            );
        }

        if (error) {
            return <p className="text-sm text-destructive text-center h-40 flex items-center justify-center">{t('dashboard.recentActivityError')}</p>;
        }

        if (!recentApplications || recentApplications.length === 0) {
            return (
                <div className="text-center py-8">
                    <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-2 text-sm font-medium text-foreground">{t('dashboard.noRecentActivityTitle')}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t('dashboard.noRecentActivity')}</p>
                    <Button asChild variant="link" className="mt-4">
                        <Link href="/apply">{t('nav.applyLoan')}</Link>
                    </Button>
                </div>
            );
        }

        return (
            <ul className="space-y-4">
                {(recentApplications as WithId<AnyApplicationData>[]).map(app => (
                    <li key={app.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors">
                        <div className="space-y-1">
                            <p className="font-medium text-foreground truncate" title={getApplicantName(app)}>{getApplicantName(app)}</p>
                            <p className="text-xs text-muted-foreground">
                                {getLoanTypeName(app)} - {app.submissionDate ? formatDate(new Date(app.submissionDate), { day: '2-digit', month: 'short', year: 'numeric' }) : ''}
                            </p>
                        </div>
                        {app.status && <Badge variant={app.status === 'approved' ? 'default' : 'secondary'} className="capitalize shrink-0">{t(`applicationStatus.${app.status}`, { defaultValue: app.status })}</Badge>}
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <Card className="shadow-lg h-full">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <List className="h-6 w-6 text-primary" />
                    <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
                </div>
                <CardDescription>{t('dashboard.recentActivityDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
                {renderContent()}
            </CardContent>
        </Card>
    );
}
```
- src/components/layout/AppSidebar.tsx:
```tsx
// src/components/layout/AppSidebar.tsx
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, APP_NAME_KEY } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  // SidebarFooter, // Not used for now
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { Building } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const { t } = useI18n();
  const pathname = usePathname();
  const { state: sidebarState, isMobile, openMobile, setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile && openMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-sidebar-primary hover:text-sidebar-primary/90 transition-colors">
          <Building className="h-7 w-7" />
          {sidebarState === 'expanded' && <span className="whitespace-nowrap">{t(APP_NAME_KEY)}</span>}
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {NAV_ITEMS.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
                className={cn(
                  "justify-start w-full", // Ensure full width for proper text alignment
                  sidebarState === 'collapsed' && "justify-center" // Center icon when collapsed
                )}
                tooltip={sidebarState === 'collapsed' ? { children: t(item.labelKey), side: "right", align: "center", sideOffset: 8 } : undefined}
                onClick={handleLinkClick}
              >
                <Link href={item.href} className="flex items-center gap-3"> {/* Increased gap for better spacing */}
                  {item.icon && <item.icon className="h-5 w-5 shrink-0" />}
                  {sidebarState === 'expanded' && <span className="whitespace-nowrap">{t(item.labelKey)}</span>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      {/* 
      <SidebarFooter className="p-2 border-t border-sidebar-border">
        // Placeholder for footer items if needed, e.g., settings, user profile
      </SidebarFooter> 
      */}
    </Sidebar>
  );
}
```
- src/components/layout/ClientLayout.tsx:
```tsx
// src/components/layout/ClientLayout.tsx
"use client";

import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useTheme } from '@/hooks/useTheme';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  // Initialize theme hook here in the top-level client component
  useTheme();
  
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container py-8">
          {children}
        </main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
```
- src/components/layout/Footer.tsx:
```tsx
// src/components/layout/Footer.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';

export function Footer() {
  const { t } = useI18n();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container py-6 text-center text-sm text-muted-foreground">
        {t('footer.copyRight', { year: currentYear.toString() })}
      </div>
    </footer>
  );
}
```
- src/components/layout/Header.tsx:
```tsx
// src/components/layout/Header.tsx
"use client";

import Link from 'next/link';
import { APP_NAME_KEY } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { useTheme } from '@/hooks/useTheme';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Building, Sun, Moon, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useRouter } from 'next/navigation';

export function Header() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [user] = useAuthState(auth);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const getInitials = (email?: string | null) => {
    if (!email) return 'U';
    return email.charAt(0).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center">
        <div className="flex items-center gap-2 mr-auto">
          <SidebarTrigger className="md:hidden -ml-2" /> 
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-primary md:hidden">
             <Building className="h-6 w-6" />
             <span>{t(APP_NAME_KEY)}</span>
          </Link>
        </div>

        <div className="flex items-center space-x-2">
          <LanguageSelector />
          
          {mounted && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme} 
              aria-label={t(theme === 'dark' ? 'dashboard.themeToggle.light' : 'dashboard.themeToggle.dark')}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          )}

          {mounted && user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                    <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName || 'User'}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>{t('auth.profile.signOut')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <SidebarTrigger className="hidden md:flex" />
        </div>
      </div>
    </header>
  );
}
```
- src/components/loan-application/LoanApplicationFormSteps.tsx:
```tsx
// src/components/loan-application/LoanApplicationFormSteps.tsx
"use client";

import type { Control } from "react-hook-form";
import type { LoanApplicationFormState } from "@/types";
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
```
- src/components/shared/ClientOnly.tsx:
```tsx
// src/components/shared/ClientOnly.tsx
"use client";

import { useState, useEffect, type ReactNode } from 'react';

interface ClientOnlyProps {
  children: ReactNode;
}

export default function ClientOnly({ children }: ClientOnlyProps) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }

  return <>{children}</>;
}
```
- src/components/shared/LanguageSelector.tsx:
```tsx
// src/components/shared/LanguageSelector.tsx
"use client";

import type { Language } from '@/types';
import { useI18n } from '@/hooks/useI18n';
import { SUPPORTED_LANGUAGES } from '@/constants/appConstants';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Globe } from 'lucide-react';

export function LanguageSelector() {
  const { language, setLanguage } = useI18n();

  const handleLanguageChange = (value: string) => {
    setLanguage(value as Language);
  };

  return (
    <div className="flex items-center space-x-2">
      <Globe className="h-5 w-5 text-muted-foreground" />
      <Select value={language} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-[120px] h-9">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          {SUPPORTED_LANGUAGES.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
```
- src/components/ui/accordion.tsx:
```tsx
"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn("border-b", className)}
    {...props}
  />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
))

AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
```
- src/components/ui/alert-dialog.tsx:
```tsx
"use client"

import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

const AlertDialog = AlertDialogPrimitive.Root

const AlertDialogTrigger = AlertDialogPrimitive.Trigger

const AlertDialogPortal = AlertDialogPrimitive.Portal

const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName

const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AlertDialogPortal>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    />
  </AlertDialogPortal>
))
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName

const AlertDialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-2 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
AlertDialogHeader.displayName = "AlertDialogHeader"

const AlertDialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
AlertDialogFooter.displayName = "AlertDialogFooter"

const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold", className)}
    {...props}
  />
))
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName

const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
AlertDialogDescription.displayName =
  AlertDialogPrimitive.Description.displayName

const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action
    ref={ref}
    className={cn(buttonVariants(), className)}
    {...props}
  />
))
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={cn(
      buttonVariants({ variant: "outline" }),
      "mt-2 sm:mt-0",
      className
    )}
    {...props}
  />
))
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}
```
- src/components/ui/alert.tsx:
```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive:
          "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
))
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-medium leading-none tracking-tight", className)}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
```
- src/components/ui/avatar.tsx:
```tsx
"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
    {...props}
  />
))
Avatar.displayName = AvatarPrimitive.Root.displayName

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full", className)}
    {...props}
  />
))
AvatarImage.displayName = AvatarPrimitive.Image.displayName

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted",
      className
    )}
    {...props}
  />
))
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName

export { Avatar, AvatarImage, AvatarFallback }
```
- src/components/ui/badge.tsx:
```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
```
- src/components/ui/button.tsx:
```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```
- src/components/ui/calendar.tsx:
```tsx
"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("h-4 w-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("h-4 w-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
```
- src/components/ui/card.tsx:
```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```
- src/components/ui/chart.tsx:
```tsx
"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }

  return context
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig
    children: React.ComponentProps<
      typeof RechartsPrimitive.ResponsiveContainer
    >["children"]
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
})
ChartContainer.displayName = "Chart"

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme || config.color
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ||
      itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
    React.ComponentProps<"div"> & {
      hideLabel?: boolean
      hideIndicator?: boolean
      indicator?: "line" | "dot" | "dashed"
      nameKey?: string
      labelKey?: string
    }
>(
  (
    {
      active,
      payload,
      className,
      indicator = "dot",
      hideLabel = false,
      hideIndicator = false,
      label,
      labelFormatter,
      labelClassName,
      formatter,
      color,
      nameKey,
      labelKey,
    },
    ref
  ) => {
    const { config } = useChart()

    const tooltipLabel = React.useMemo(() => {
      if (hideLabel || !payload?.length) {
        return null
      }

      const [item] = payload
      const key = `${labelKey || item.dataKey || item.name || "value"}`
      const itemConfig = getPayloadConfigFromPayload(config, item, key)
      const value =
        !labelKey && typeof label === "string"
          ? config[label as keyof typeof config]?.label || label
          : itemConfig?.label

      if (labelFormatter) {
        return (
          <div className={cn("font-medium", labelClassName)}>
            {labelFormatter(value, payload)}
          </div>
        )
      }

      if (!value) {
        return null
      }

      return <div className={cn("font-medium", labelClassName)}>{value}</div>
    }, [
      label,
      labelFormatter,
      payload,
      hideLabel,
      labelClassName,
      config,
      labelKey,
    ])

    if (!active || !payload?.length) {
      return null
    }

    const nestLabel = payload.length === 1 && indicator !== "dot"

    return (
      <div
        ref={ref}
        className={cn(
          "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
          className
        )}
      >
        {!nestLabel ? tooltipLabel : null}
        <div className="grid gap-1.5">
          {payload.map((item, index) => {
            const key = `${nameKey || item.name || item.dataKey || "value"}`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = color || item.payload.fill || item.color

            return (
              <div
                key={item.dataKey}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center"
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn(
                            "shrink-0 rounded-[2px] border-[--color-border] bg-[--color-bg]",
                            {
                              "h-2.5 w-2.5": indicator === "dot",
                              "w-1": indicator === "line",
                              "w-0 border-[1.5px] border-dashed bg-transparent":
                                indicator === "dashed",
                              "my-0.5": nestLabel && indicator === "dashed",
                            }
                          )}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between leading-none",
                        nestLabel ? "items-end" : "items-center"
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">
                          {itemConfig?.label || item.name}
                        </span>
                      </div>
                      {item.value && (
                        <span className="font-mono font-medium tabular-nums text-foreground">
                          {item.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
)
ChartTooltipContent.displayName = "ChartTooltip"

const ChartLegend = RechartsPrimitive.Legend

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> &
    Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
      hideIcon?: boolean
      nameKey?: string
    }
>(
  (
    { className, hideIcon = false, payload, verticalAlign = "bottom", nameKey },
    ref
  ) => {
    const { config } = useChart()

    if (!payload?.length) {
      return null
    }

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-center gap-4",
          verticalAlign === "top" ? "pb-3" : "pt-3",
          className
        )}
      >
        {payload.map((item) => {
          const key = `${nameKey || item.dataKey || "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={item.value}
              className={cn(
                "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-2 w-2 shrink-0 rounded-[2px]"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              {itemConfig?.label}
            </div>
          )
        })}
      </div>
    )
  }
)
ChartLegendContent.displayName = "ChartLegend"

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== "object" || payload === null) {
    return undefined
  }

  const payloadPayload =
    "payload" in payload &&
    typeof payload.payload === "object" &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === "string"
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config
    ? config[configLabelKey]
    : config[key as keyof typeof config]
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
}
```
- src/components/ui/checkbox.tsx:
```tsx
"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <Check className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
```
- src/components/ui/dialog.tsx:
```tsx
"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
```
- src/components/ui/dropdown-menu.tsx:
```tsx
"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "@/lib/utils"

const DropdownMenu = DropdownMenuPrimitive.Root

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger

const DropdownMenuGroup = DropdownMenuPrimitive.Group

const DropdownMenuPortal = DropdownMenuPrimitive.Portal

const DropdownMenuSub = DropdownMenuPrimitive.Sub

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto" />
  </DropdownMenuPrimitive.SubTrigger>
))
DropdownMenuSubTrigger.displayName =
  DropdownMenuPrimitive.SubTrigger.displayName

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
DropdownMenuSubContent.displayName =
  DropdownMenuPrimitive.SubContent.displayName

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
))
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
))
DropdownMenuCheckboxItem.displayName =
  DropdownMenuPrimitive.CheckboxItem.displayName

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
))
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-sm font-semibold",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName

const DropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    />
  )
}
DropdownMenuShortcut.displayName = "DropdownMenuShortcut"

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
}
```
- src/components/ui/form.tsx:
```tsx
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { Slot } from "@radix-ui/react-slot"
import {
  Controller,
  FormProvider,
  useFormContext,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState, formState } = useFormContext()

  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

type FormItemContextValue = {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
)

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField()

  return (
    <Label
      ref={ref}
      className={cn(error && "text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  )
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  )
})
FormControl.displayName = "FormControl"

const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { formDescriptionId } = useFormField()

  return (
    <p
      ref={ref}
      id={formDescriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
})
FormDescription.displayName = "FormDescription"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? "") : children

  if (!body) {
    return null
  }

  return (
    <p
      ref={ref}
      id={formMessageId}
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  )
})
FormMessage.displayName = "FormMessage"

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
}
```
- src/components/ui/input.tsx:
```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
```
- src/components/ui/label.tsx:
```tsx
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
)

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
))
Label.displayName = LabelPrimitive.Root.displayName

export { Label }
```
- src/components/ui/menubar.tsx:
```tsx
"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "@/lib/utils"

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup {...props} />
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Root
    ref={ref}
    className={cn(
      "flex h-10 items-center space-x-1 rounded-md border bg-background p-1",
      className
    )}
    {...props}
  />
))
Menubar.displayName = MenubarPrimitive.Root.displayName

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
      className
    )}
    {...props}
  />
))
MenubarTrigger.displayName = MenubarPrimitive.Trigger.displayName

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
      inset && "pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </MenubarPrimitive.SubTrigger>
))
MenubarSubTrigger.displayName = MenubarPrimitive.SubTrigger.displayName

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
MenubarSubContent.displayName = MenubarPrimitive.SubContent.displayName

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(
  (
    { className, align = "start", alignOffset = -4, sideOffset = 8, ...props },
    ref
  ) => (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        ref={ref}
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
)
MenubarContent.displayName = MenubarPrimitive.Content.displayName

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
MenubarItem.displayName = MenubarPrimitive.Item.displayName

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.CheckboxItem>
))
MenubarCheckboxItem.displayName = MenubarPrimitive.CheckboxItem.displayName

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.RadioItem>
))
MenubarRadioItem.displayName = MenubarPrimitive.RadioItem.displayName

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-sm font-semibold",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
MenubarLabel.displayName = MenubarPrimitive.Label.displayName

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
MenubarSeparator.displayName = MenubarPrimitive.Separator.displayName

const MenubarShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}
MenubarShortcut.displayname = "MenubarShortcut"

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
}
```
- src/components/ui/popover.tsx:
```tsx
"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"

const Popover = PopoverPrimitive.Root

const PopoverTrigger = PopoverPrimitive.Trigger

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
))
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export { Popover, PopoverTrigger, PopoverContent }
```
- src/components/ui/progress.tsx:
```tsx
"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
```
- src/components/ui/radio-group.tsx:
```tsx
"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"

import { cn } from "@/lib/utils"

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn("grid gap-2", className)}
      {...props}
      ref={ref}
    />
  )
})
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
})
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export { RadioGroup, RadioGroupItem }
```
- src/components/ui/scroll-area.tsx:
```tsx
"use client"

import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "@/lib/utils"

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitive.Root
    ref={ref}
    className={cn("relative overflow-hidden", className)}
    {...props}
  >
    <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">
      {children}
    </ScrollAreaPrimitive.Viewport>
    <ScrollBar />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
))
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName

const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <ScrollAreaPrimitive.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" &&
        "h-full w-2.5 border-l border-l-transparent p-[1px]",
      orientation === "horizontal" &&
        "h-2.5 flex-col border-t border-t-transparent p-[1px]",
      className
    )}
    {...props}
  >
    <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
  </ScrollAreaPrimitive.ScrollAreaScrollbar>
))
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName

export { ScrollArea, ScrollBar }
```
- src/components/ui/select.tsx:
```tsx
"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { Check, ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root

const SelectGroup = SelectPrimitive.Group

const SelectValue = SelectPrimitive.Value

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn(
      "flex cursor-default items-center justify-center py-1",
      className
    )}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn(
      "flex cursor-default items-center justify-center py-1",
      className
    )}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)}
    {...props}
  />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}
```
- src/components/ui/separator.tsx:
```tsx
"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(
  (
    { className, orientation = "horizontal", decorative = true, ...props },
    ref
  ) => (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className
      )}
      {...props}
    />
  )
)
Separator.displayName = SeparatorPrimitive.Root.displayName

export { Separator }
```
- src/components/ui/sheet.tsx:
```tsx
"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Sheet = SheetPrimitive.Root

const SheetTrigger = SheetPrimitive.Trigger

const SheetClose = SheetPrimitive.Close

const SheetPortal = SheetPrimitive.Portal

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName

const sheetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = "right", className, children, ...props }, ref) => (
  <SheetPortal>
    <SheetOverlay />
    <SheetPrimitive.Content
      ref={ref}
      className={cn(sheetVariants({ side }), className)}
      {...props}
    >
      {children}
      <SheetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </SheetPrimitive.Close>
    </SheetPrimitive.Content>
  </SheetPortal>
))
SheetContent.displayName = SheetPrimitive.Content.displayName

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-2 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
SheetHeader.displayName = "SheetHeader"

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
SheetFooter.displayName = "SheetFooter"

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold text-foreground", className)}
    {...props}
  />
))
SheetTitle.displayName = SheetPrimitive.Title.displayName

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
SheetDescription.displayName = SheetPrimitive.Description.displayName

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
```
- src/components/ui/sidebar.tsx:
```tsx
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { VariantProps, cva } from "class-variance-authority"
import { PanelLeft } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContext = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContext | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }
>(
  (
    {
      defaultOpen = true,
      open: openProp,
      onOpenChange: setOpenProp,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const isMobile = useIsMobile()
    const [openMobile, setOpenMobile] = React.useState(false)

    // This is the internal state of the sidebar.
    // We use openProp and setOpenProp for control from outside the component.
    const [_open, _setOpen] = React.useState(defaultOpen)
    const open = openProp ?? _open
    const setOpen = React.useCallback(
      (value: boolean | ((value: boolean) => boolean)) => {
        const openState = typeof value === "function" ? value(open) : value
        if (setOpenProp) {
          setOpenProp(openState)
        } else {
          _setOpen(openState)
        }

        // This sets the cookie to keep the sidebar state.
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
      },
      [setOpenProp, open]
    )

    // Helper to toggle the sidebar.
    const toggleSidebar = React.useCallback(() => {
      return isMobile
        ? setOpenMobile((open) => !open)
        : setOpen((open) => !open)
    }, [isMobile, setOpen, setOpenMobile])

    // Adds a keyboard shortcut to toggle the sidebar.
    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (
          event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
          (event.metaKey || event.ctrlKey)
        ) {
          event.preventDefault()
          toggleSidebar()
        }
      }

      window.addEventListener("keydown", handleKeyDown)
      return () => window.removeEventListener("keydown", handleKeyDown)
    }, [toggleSidebar])

    // We add a state so that we can do data-state="expanded" or "collapsed".
    // This makes it easier to style the sidebar with Tailwind classes.
    const state = open ? "expanded" : "collapsed"

    const contextValue = React.useMemo<SidebarContext>(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }),
      [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
    )

    return (
      <SidebarContext.Provider value={contextValue}>
        <TooltipProvider delayDuration={0}>
          <div
            style={
              {
                "--sidebar-width": SIDEBAR_WIDTH,
                "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
                ...style,
              } as React.CSSProperties
            }
            className={cn(
              "group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar",
              className
            )}
            ref={ref}
            {...props}
          >
            {children}
          </div>
        </TooltipProvider>
      </SidebarContext.Provider>
    )
  }
)
SidebarProvider.displayName = "SidebarProvider"

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right"
    variant?: "sidebar" | "floating" | "inset"
    collapsible?: "offcanvas" | "icon" | "none"
  }
>(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "offcanvas",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

    if (collapsible === "none") {
      return (
        <div
          className={cn(
            "flex h-full w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      )
    }

    if (isMobile) {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
          <SheetContent
            data-sidebar="sidebar"
            data-mobile="true"
            className="w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
            style={
              {
                "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
              } as React.CSSProperties
            }
            side={side}
          >
            <div className="flex h-full w-full flex-col">{children}</div>
          </SheetContent>
        </Sheet>
      )
    }

    return (
      <div
        ref={ref}
        className="group peer hidden md:block text-sidebar-foreground"
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-variant={variant}
        data-side={side}
      >
        {/* This is what handles the sidebar gap on desktop */}
        <div
          className={cn(
            "duration-200 relative h-svh w-[--sidebar-width] bg-transparent transition-[width] ease-linear",
            "group-data-[collapsible=offcanvas]:w-0",
            "group-data-[side=right]:rotate-180",
            variant === "floating" || variant === "inset"
              ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]"
              : "group-data-[collapsible=icon]:w-[--sidebar-width-icon]"
          )}
        />
        <div
          className={cn(
            "duration-200 fixed inset-y-0 z-10 hidden h-svh w-[--sidebar-width] transition-[left,right,width] ease-linear md:flex",
            side === "left"
              ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
              : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
            // Adjust the padding for floating and inset variants.
            variant === "floating" || variant === "inset"
              ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]"
              : "group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l",
            className
          )}
          {...props}
        >
          <div
            data-sidebar="sidebar"
            className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow"
          >
            {children}
          </div>
        </div>
      </div>
    )
  }
)
Sidebar.displayName = "Sidebar"

const SidebarTrigger = React.forwardRef<
  React.ElementRef<typeof Button>,
  React.ComponentProps<typeof Button>
>(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      ref={ref}
      data-sidebar="trigger"
      variant="ghost"
      size="icon"
      className={cn("h-7 w-7", className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeft />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
})
SidebarTrigger.displayName = "SidebarTrigger"

const SidebarRail = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, ...props }, ref) => {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      ref={ref}
      data-sidebar="rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
        "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
})
SidebarRail.displayName = "SidebarRail"

const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"main">
>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn(
        "relative flex min-h-svh flex-1 flex-col bg-background",
        "peer-data-[variant=inset]:min-h-[calc(100svh-theme(spacing.4))] md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
        className
      )}
      {...props}
    />
  )
})
SidebarInset.displayName = "SidebarInset"

const SidebarInput = React.forwardRef<
  React.ElementRef<typeof Input>,
  React.ComponentProps<typeof Input>
>(({ className, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      data-sidebar="input"
      className={cn(
        "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        className
      )}
      {...props}
    />
  )
})
SidebarInput.displayName = "SidebarInput"

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
})
SidebarHeader.displayName = "SidebarHeader"

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
})
SidebarFooter.displayName = "SidebarFooter"

const SidebarSeparator = React.forwardRef<
  React.ElementRef<typeof Separator>,
  React.ComponentProps<typeof Separator>
>(({ className, ...props }, ref) => {
  return (
    <Separator
      ref={ref}
      data-sidebar="separator"
      className={cn("mx-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  )
})
SidebarSeparator.displayName = "SidebarSeparator"

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
})
SidebarContent.displayName = "SidebarContent"

const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  )
})
SidebarGroup.displayName = "SidebarGroup"

const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { asChild?: boolean }
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      ref={ref}
      data-sidebar="group-label"
      className={cn(
        "duration-200 flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opa] ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className
      )}
      {...props}
    />
  )
})
SidebarGroupLabel.displayName = "SidebarGroupLabel"

const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & { asChild?: boolean }
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-sidebar="group-action"
      className={cn(
        "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
})
SidebarGroupAction.displayName = "SidebarGroupAction"

const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="group-content"
    className={cn("w-full text-sm", className)}
    {...props}
  />
))
SidebarGroupContent.displayName = "SidebarGroupContent"

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu"
    className={cn("flex w-full min-w-0 flex-col gap-1", className)}
    {...props}
  />
))
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-sidebar="menu-item"
    className={cn("group/menu-item relative", className)}
    {...props}
  />
))
SidebarMenuItem.displayName = "SidebarMenuItem"

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    isActive?: boolean
    tooltip?: string | React.ComponentProps<typeof TooltipContent>
  } & VariantProps<typeof sidebarMenuButtonVariants>
>(
  (
    {
      asChild = false,
      isActive = false,
      variant = "default",
      size = "default",
      tooltip,
      className,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"
    const { isMobile, state } = useSidebar()

    const button = (
      <Comp
        ref={ref}
        data-sidebar="menu-button"
        data-size={size}
        data-active={isActive}
        className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
        {...props}
      />
    )

    if (!tooltip) {
      return button
    }

    if (typeof tooltip === "string") {
      tooltip = {
        children: tooltip,
      }
    }

    return (
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent
          side="right"
          align="center"
          hidden={state !== "collapsed" || isMobile}
          {...tooltip}
        />
      </Tooltip>
    )
  }
)
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    showOnHover?: boolean
  }
>(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      className={cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
        className
      )}
      {...props}
    />
  )
})
SidebarMenuAction.displayName = "SidebarMenuAction"

const SidebarMenuBadge = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="menu-badge"
    className={cn(
      "absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground select-none pointer-events-none",
      "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
      "peer-data-[size=sm]/menu-button:top-1",
      "peer-data-[size=default]/menu-button:top-1.5",
      "peer-data-[size=lg]/menu-button:top-2.5",
      "group-data-[collapsible=icon]:hidden",
      className
    )}
    {...props}
  />
))
SidebarMenuBadge.displayName = "SidebarMenuBadge"

const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    showIcon?: boolean
  }
>(({ className, showIcon = false, ...props }, ref) => {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      ref={ref}
      data-sidebar="menu-skeleton"
      className={cn("rounded-md h-8 flex gap-2 px-2 items-center", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 flex-1 max-w-[--skeleton-width]"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
})
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton"

const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu-sub"
    className={cn(
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
      "group-data-[collapsible=icon]:hidden",
      className
    )}
    {...props}
  />
))
SidebarMenuSub.displayName = "SidebarMenuSub"

const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ ...props }, ref) => <li ref={ref} {...props} />)
SidebarMenuSubItem.displayName = "SidebarMenuSubItem"

const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    asChild?: boolean
    size?: "sm" | "md"
    isActive?: boolean
  }
>(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
})
SidebarMenuSubButton.displayName = "SidebarMenuSubButton"

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
```
- src/components/ui/skeleton.tsx:
```tsx
import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
```
- src/components/ui/slider.tsx:
```tsx
"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
```
- src/components/ui/switch.tsx:
```tsx
"use client"

import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
```
- src/components/ui/table.tsx:
```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
))
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
))
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-muted-foreground", className)}
    {...props}
  />
))
TableCaption.displayName = "TableCaption"

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
```
- src/components/ui/tabs.tsx:
```tsx
"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
      className
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
```
- src/components/ui/textarea.tsx:
```tsx
import * as React from 'react';

import {cn} from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({className, ...props}, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export {Textarea};
```
- src/components/ui/toast.tsx:
```tsx
"use client"

import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives.Viewport.displayName

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  )
})
Toast.displayName = ToastPrimitives.Root.displayName

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      className
    )}
    {...props}
  />
))
ToastAction.displayName = ToastPrimitives.Action.displayName

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
))
ToastClose.displayName = ToastPrimitives.Close.displayName

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn("text-sm font-semibold", className)}
    {...props}
  />
))
ToastTitle.displayName = ToastPrimitives.Title.displayName

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
))
ToastDescription.displayName = ToastPrimitives.Description.displayName

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>

type ToastActionElement = React.ReactElement<typeof ToastAction>

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
}
```
- src/components/ui/toaster.tsx:
```tsx
"use client"

import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
```
- src/components/ui/tooltip.tsx:
```tsx
"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
```
- src/constants/appConstants.ts:
```ts
import type { Language, NavItem, LoanMetric, LoanType, Bank, LoanTypeId, RateType, BankCategory } from '@/types';
import { Home, User, GraduationCap, Car, Landmark, Percent, FileText, GitCompareArrows, HandCoins, FileDown, BadgeIndianRupee, Briefcase, Gem, Building, FileEdit, Archive, Sparkles } from 'lucide-react';

export const APP_NAME_KEY = "appName";

export const SUPPORTED_LANGUAGES: { code: Language; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'mr', name: 'मराठी' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'ur', name: 'اردو' },
  { code: 'gu', name: 'ગુજરાતી' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'or', name: 'ଓଡ଼ିଆ' },
  { code: 'ml', name: 'മലയാളം' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ' },
  { code: 'as', name: 'অসমীয়া' },
  { code: 'sa', name: 'संस्कृतम्' },
  { code: 'kok', name: 'कोंकणी' },
  { code: 'ne', name: 'नेपाली' },
  { code: 'sd', name: 'سنڌي' },
  { code: 'mai', name: 'मैथिली' },
  { code: 'doi', name: 'डोगरी' },
  { code: 'ks', name: 'कश्मीरी' },
  { code: 'mni', name: 'মৈতৈলোন্' },
  { code: 'brx', name: 'बर’' },
  { code: 'sat', name: 'संताली' },
];

export const DEFAULT_LANGUAGE: Language = 'en';

export const NAV_ITEMS: NavItem[] = [
  { href: '/', labelKey: 'nav.dashboard', icon: Landmark },
  { href: '/apply', labelKey: 'nav.applyLoan', icon: FileText },
  { href: '/application-form', labelKey: 'nav.applicationForm', icon: FileEdit },
  { href: '/view-applications', labelKey: 'nav.viewApplications', icon: Archive },
  { href: '/compare', labelKey: 'nav.compareLoans', icon: GitCompareArrows },
  { href: '/report', labelKey: 'nav.downloadReport', icon: FileDown },
];

export const DASHBOARD_METRICS: LoanMetric[] = [
  { labelKey: 'dashboard.totalLoans', value: 1250, icon: Building },
  { labelKey: 'dashboard.avgLoanSize', value: 500000, icon: BadgeIndianRupee, currency: 'INR' },
  { labelKey: 'dashboard.approvalRate', value: 75, icon: Percent, percentage: true },
];

export const BANK_CATEGORIES: BankCategory[] = ['Public Sector', 'Private Sector', 'Small Finance Bank', 'Foreign Bank', 'NBFC'];


export const LOAN_TYPES: LoanType[] = [
  { 
    id: 'home', 
    nameKey: 'loanTypes.home.name', 
    icon: Home, 
    descriptionKey: 'loanTypes.home.description',
    interestRate: 8.5, 
    rateType: 'floating',
    minTenure: 60, 
    maxTenure: 360, 
    maxAmount: 7500000,
    processingFee: 5000
  },
  { 
    id: 'personal', 
    nameKey: 'loanTypes.personal.name', 
    icon: User, 
    descriptionKey: 'loanTypes.personal.description',
    interestRate: 11.2, 
    rateType: 'fixed',
    minTenure: 12, 
    maxTenure: 60, 
    maxAmount: 1000000,
    processingFee: 2000
  },
  { 
    id: 'education', 
    nameKey: 'loanTypes.education.name', 
    icon: GraduationCap, 
    descriptionKey: 'loanTypes.education.description',
    interestRate: 9.0, 
    rateType: 'fixed',
    minTenure: 24, 
    maxTenure: 180, 
    maxAmount: 4000000,
    processingFee: 1000
  },
  { 
    id: 'vehicle', 
    nameKey: 'loanTypes.vehicle.name', 
    icon: Car, 
    descriptionKey: 'loanTypes.vehicle.description',
    interestRate: 9.5, 
    rateType: 'fixed',
    minTenure: 12, 
    maxTenure: 84, 
    maxAmount: 2000000,
    processingFee: 1500
  },
  {
    id: 'business',
    nameKey: 'loanTypes.business.name',
    icon: Briefcase,
    descriptionKey: 'loanTypes.business.description',
    interestRate: 12.5,
    rateType: 'floating',
    minTenure: 12,
    maxTenure: 120,
    maxAmount: 10000000, // 1 Crore INR
    processingFee: 10000
  },
  {
    id: 'gold',
    nameKey: 'loanTypes.gold.name',
    icon: Gem,
    descriptionKey: 'loanTypes.gold.description',
    interestRate: 7.0,
    rateType: 'fixed',
    minTenure: 6,
    maxTenure: 36,
    maxAmount: 5000000, // 50 Lakh INR
    processingFee: 5500
  }
];

export const BANKS_DATA: Bank[] = [
  {
    id: 'sbi',
    name: 'State Bank of India', 
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Public Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.60, rateType: 'floating', processingFee: 6000 },
      { loanTypeId: 'personal', interestRate: 11.15, rateType: 'fixed', processingFee: 2500 },
      { loanTypeId: 'vehicle', interestRate: 8.85, rateType: 'fixed', processingFee: 1800 },
      { loanTypeId: 'education', interestRate: 9.20, rateType: 'fixed', processingFee: 1000 },
      { loanTypeId: 'business', interestRate: 12.00, rateType: 'floating', processingFee: 10000 },
      { loanTypeId: 'gold', interestRate: 7.50, rateType: 'fixed', processingFee: 5500 },
    ]
  },
  {
    id: 'hdfc',
    name: 'HDFC Bank', 
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Private Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.70, rateType: 'floating', processingFee: 6000 },
      { loanTypeId: 'personal', interestRate: 10.50, rateType: 'fixed', processingFee: 2500 },
      { loanTypeId: 'vehicle', interestRate: 9.40, rateType: 'fixed', processingFee: 1800 },
      { loanTypeId: 'business', interestRate: 11.50, rateType: 'floating', processingFee: 10000 },
      { loanTypeId: 'gold', interestRate: 9.00, rateType: 'fixed', processingFee: 5500 },
    ]
  },
  {
    id: 'icici',
    name: 'ICICI Bank', 
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Private Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.75, rateType: 'floating', processingFee: 6000 },
      { loanTypeId: 'personal', interestRate: 10.75, rateType: 'fixed', processingFee: 2500 },
      { loanTypeId: 'vehicle', interestRate: 9.00, rateType: 'fixed', processingFee: 1800 },
      { loanTypeId: 'education', interestRate: 9.50, rateType: 'fixed', processingFee: 1000 },
      { loanTypeId: 'business', interestRate: 12.25, rateType: 'floating', processingFee: 10000 },
      { loanTypeId: 'gold', interestRate: 8.00, rateType: 'fixed', processingFee: 5500 },
    ]
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Private Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.80, rateType: 'floating', processingFee: 6000 },
      { loanTypeId: 'personal', interestRate: 10.99, rateType: 'fixed', processingFee: 2500 },
      { loanTypeId: 'vehicle', interestRate: 9.20, rateType: 'fixed', processingFee: 1800 },
      { loanTypeId: 'business', interestRate: 11.75, rateType: 'floating', processingFee: 10000 },
    ]
  },
  {
    id: 'pnb',
    name: 'Punjab National Bank',
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Public Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.50, rateType: 'floating', processingFee: 5000 },
      { loanTypeId: 'personal', interestRate: 11.80, rateType: 'fixed', processingFee: 2000 },
      { loanTypeId: 'education', interestRate: 8.90, rateType: 'fixed', processingFee: 1000 },
      { loanTypeId: 'business', interestRate: 12.50, rateType: 'floating', processingFee: 10000 },
      { loanTypeId: 'gold', interestRate: 7.75, rateType: 'fixed', processingFee: 5500 },
    ]
  },
  {
    id: 'kotak',
    name: 'Kotak Mahindra Bank',
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Private Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.70, rateType: 'floating', processingFee: 6000 },
      { loanTypeId: 'personal', interestRate: 10.99, rateType: 'fixed', processingFee: 2500 },
      { loanTypeId: 'vehicle', interestRate: 9.50, rateType: 'fixed', processingFee: 1800 },
      { loanTypeId: 'business', interestRate: 11.90, rateType: 'floating', processingFee: 10000 },
      { loanTypeId: 'gold', interestRate: 8.25, rateType: 'fixed', processingFee: 5500 },
    ]
  },
  {
    id: 'bob',
    name: 'Bank of Baroda',
    logoUrl: 'https://placehold.co/40x40.png',
    bankCategory: 'Public Sector',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.40, rateType: 'floating', processingFee: 5000 },
      { loanTypeId: 'personal', interestRate: 11.50, rateType: 'fixed', processingFee: 2000 },
      { loanTypeId: 'vehicle', interestRate: 8.75, rateType: 'fixed', processingFee: 1500 },
      { loanTypeId: 'education', interestRate: 9.15, rateType: 'fixed', processingFee: 1000 },
      { loanTypeId: 'gold', interestRate: 7.85, rateType: 'fixed', processingFee: 5500 },
    ]
  }
];


export const RATE_THRESHOLDS = {
  low: 9.0,  // Rates <= 9.0% are considered low
  medium: 12.0, // Rates > 9.0% and <= 12.0% are medium
  // Rates > 12.0% are high
};
```
- src/contexts/I18nContext.tsx:
```tsx
// src/contexts/I18nContext.tsx
"use client";

import type { Language } from '@/types';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '@/constants/appConstants';
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';

// Statically import all translations
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import bn from '@/locales/bn.json';
import te from '@/locales/te.json';
import mr from '@/locales/mr.json';
import ta from '@/locales/ta.json';
import ur from '@/locales/ur.json';
import gu from '@/locales/gu.json';
import kn from '@/locales/kn.json';
import or from '@/locales/or.json';
import ml from '@/locales/ml.json';
import pa from '@/locales/pa.json';
import as from '@/locales/as.json';
import sa from '@/locales/sa.json';
import kok from '@/locales/kok.json';
import ne from '@/locales/ne.json';
import sd from '@/locales/sd.json';
import mai from '@/locales/mai.json';
import doi from '@/locales/doi.json';
import ks from '@/locales/ks.json';
import mni from '@/locales/mni.json';
import brx from '@/locales/brx.json';
import sat from '@/locales/sat.json';


interface Translations {
  [key: string]: string | Translations;
}

const allTranslations: Record<Language, Translations> = {
  en, hi, bn, te, mr, ta, ur, gu, kn, or, ml, pa, as, sa, kok, ne, sd, mai, doi, ks, mni, brx, sat
};


export interface I18nContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, substitutions?: Record<string, string | number>) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatDate: (date: Date | number, options?: Intl.DateTimeFormatOptions) => string;
}

export const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);
  const [translations, setTranslations] = useState<Translations>(allTranslations[DEFAULT_LANGUAGE]);

  useEffect(() => {
    const desiredTranslations = allTranslations[language] || allTranslations[DEFAULT_LANGUAGE];
    setTranslations(desiredTranslations);
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    if (SUPPORTED_LANGUAGES.find(l => l.code === lang)) {
      setLanguageState(lang);
      if (typeof window !== "undefined") {
        localStorage.setItem('loanview-language', lang);
      }
    } else {
      console.warn(`Unsupported language: ${lang}. Falling back to ${DEFAULT_LANGUAGE}.`);
      setLanguageState(DEFAULT_LANGUAGE);
       if (typeof window !== "undefined") {
        localStorage.setItem('loanview-language', DEFAULT_LANGUAGE);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedLang = localStorage.getItem('loanview-language') as Language | null;
      if (storedLang && SUPPORTED_LANGUAGES.find(l => l.code === storedLang)) {
        setLanguageState(storedLang);
      }
    }
  }, []);


  const t = useCallback((key: string, substitutions?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let text: string | Translations | undefined = translations;

    for (const k of keys) {
      if (text && typeof text === 'object' && k in text) {
        text = text[k];
      } else {
        text = undefined;
        break;
      }
    }

    if (typeof text !== 'string') {
      // console.warn(`Translation key "${key}" not found for language "${language}".`);
      return key; // Return the key itself if not found
    }

    if (substitutions) {
      return Object.entries(substitutions).reduce((acc, [subKey, subValue]) => {
        return acc.replace(new RegExp(`{{${subKey}}}`, 'g'), String(subValue));
      }, text as string);
    }
    
    return text as string;
  }, [translations, language]);

  const formatNumber = useCallback((value: number, options?: Intl.NumberFormatOptions): string => {
    return new Intl.NumberFormat(language, options).format(value);
  }, [language]);

  const formatDate = useCallback((date: Date | number, options?: Intl.DateTimeFormatOptions): string => {
    const defaultOptions: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...options,
    };
    return new Intl.DateTimeFormat(language, defaultOptions).format(date);
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, formatNumber, formatDate }}>
      {children}
    </I18nContext.Provider>
  );
};
```
- src/firebase/client-provider.tsx:
```tsx
'use client';

import React, { type ReactNode } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { firebaseApp, auth, firestore } from '@/firebase';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {

  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={auth}
      firestore={firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
```
- src/firebase/error-emitter.ts:
```ts
'use client';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Defines the shape of all possible events and their corresponding payload types.
 * This centralizes event definitions for type safety across the application.
 */
export interface AppEvents {
  'permission-error': FirestorePermissionError;
}

// A generic type for a callback function.
type Callback<T> = (data: T) => void;

/**
 * A strongly-typed pub/sub event emitter.
 * It uses a generic type T that extends a record of event names to payload types.
 */
function createEventEmitter<T extends Record<string, any>>() {
  // The events object stores arrays of callbacks, keyed by event name.
  // The types ensure that a callback for a specific event matches its payload type.
  const events: { [K in keyof T]?: Array<Callback<T[K]>> } = {};

  return {
    /**
     * Subscribe to an event.
     * @param eventName The name of the event to subscribe to.
     * @param callback The function to call when the event is emitted.
     */
    on<K extends keyof T>(eventName: K, callback: Callback<T[K]>) {
      if (!events[eventName]) {
        events[eventName] = [];
      }
      events[eventName]?.push(callback);
    },

    /**
     * Unsubscribe from an event.
     * @param eventName The name of the event to unsubscribe from.
     * @param callback The specific callback to remove.
     */
    off<K extends keyof T>(eventName: K, callback: Callback<T[K]>) {
      if (!events[eventName]) {
        return;
      }
      events[eventName] = events[eventName]?.filter(cb => cb !== callback);
    },

    /**
     * Publish an event to all subscribers.
     * @param eventName The name of the event to emit.
     * @param data The data payload that corresponds to the event's type.
     */
    emit<K extends keyof T>(eventName: K, data: T[K]) {
      if (!events[eventName]) {
        return;
      }
      events[eventName]?.forEach(callback => callback(data));
    },
  };
}

// Create and export a singleton instance of the emitter, typed with our AppEvents interface.
export const errorEmitter = createEventEmitter<AppEvents>();
```
- src/firebase/errors.ts:
```ts
'use client';
import { getAuth, type User } from 'firebase/auth';

type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

interface FirebaseAuthToken {
  name: string | null;
  email: string | null;
  email_verified: boolean;
  phone_number: string | null;
  sub: string;
  firebase: {
    identities: Record<string, string[]>;
    sign_in_provider: string;
    tenant: string | null;
  };
}

interface FirebaseAuthObject {
  uid: string;
  token: FirebaseAuthToken;
}

interface SecurityRuleRequest {
  auth: FirebaseAuthObject | null;
  method: string;
  path: string;
  resource?: {
    data: any;
  };
}

/**
 * Builds a security-rule-compliant auth object from the Firebase User.
 * @param currentUser The currently authenticated Firebase user.
 * @returns An object that mirrors request.auth in security rules, or null.
 */
function buildAuthObject(currentUser: User | null): FirebaseAuthObject | null {
  if (!currentUser) {
    return null;
  }

  const token: FirebaseAuthToken = {
    name: currentUser.displayName,
    email: currentUser.email,
    email_verified: currentUser.emailVerified,
    phone_number: currentUser.phoneNumber,
    sub: currentUser.uid,
    firebase: {
      identities: currentUser.providerData.reduce((acc, p) => {
        if (p.providerId) {
          acc[p.providerId] = [p.uid];
        }
        return acc;
      }, {} as Record<string, string[]>),
      sign_in_provider: currentUser.providerData[0]?.providerId || 'custom',
      tenant: currentUser.tenantId,
    },
  };

  return {
    uid: currentUser.uid,
    token: token,
  };
}

/**
 * Builds the complete, simulated request object for the error message.
 * It safely tries to get the current authenticated user.
 * @param context The context of the failed Firestore operation.
 * @returns A structured request object.
 */
function buildRequestObject(context: SecurityRuleContext): SecurityRuleRequest {
  let authObject: FirebaseAuthObject | null = null;
  try {
    // Safely attempt to get the current user.
    const firebaseAuth = getAuth();
    const currentUser = firebaseAuth.currentUser;
    if (currentUser) {
      authObject = buildAuthObject(currentUser);
    }
  } catch {
    // This will catch errors if the Firebase app is not yet initialized.
    // In this case, we'll proceed without auth information.
  }

  return {
    auth: authObject,
    method: context.operation,
    path: `/databases/(default)/documents/${context.path}`,
    resource: context.requestResourceData ? { data: context.requestResourceData } : undefined,
  };
}

/**
 * Builds the final, formatted error message for the LLM.
 * @param requestObject The simulated request object.
 * @returns A string containing the error message and the JSON payload.
 */
function buildErrorMessage(requestObject: SecurityRuleRequest): string {
  return `Missing or insufficient permissions: The following request was denied by Firestore Security Rules:
${JSON.stringify(requestObject, null, 2)}`;
}

/**
 * A custom error class designed to be consumed by an LLM for debugging.
 * It structures the error information to mimic the request object
 * available in Firestore Security Rules.
 */
export class FirestorePermissionError extends Error {
  public readonly request: SecurityRuleRequest;

  constructor(context: SecurityRuleContext) {
    const requestObject = buildRequestObject(context);
    super(buildErrorMessage(requestObject));
    this.name = 'FirebaseError';
    this.request = requestObject;
  }
}
```
- src/firebase/firestore/use-collection.tsx:
```tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Query,
  onSnapshot,
  DocumentData,
  FirestoreError,
  QuerySnapshot,
  CollectionReference,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/** Utility type to add an 'id' field to a given type T. */
export type WithId<T> = T & { id: string };

/**
 * Interface for the return value of the useCollection hook.
 * @template T Type of the document data.
 */
export interface UseCollectionResult<T> {
  data: WithId<T>[] | null; // Document data with ID, or null.
  isLoading: boolean;       // True if loading.
  error: FirestoreError | Error | null; // Error object, or null.
}

/**
 * React hook to subscribe to a Firestore collection or query in real-time.
 * Handles nullable references/queries.
 * 
 *
 * IMPORTANT! YOU MUST MEMOIZE the inputted memoizedTargetRefOrQuery or BAD THINGS WILL HAPPEN
 * use useMemo to memoize it per React guidence.  Also make sure that it's dependencies are stable
 * references
 *  
 * @template T Optional type for document data. Defaults to any.
 * @param {CollectionReference<DocumentData> | Query<DocumentData> | null | undefined} targetRefOrQuery -
 * The Firestore CollectionReference or Query. Waits if null/undefined.
 * @returns {UseCollectionResult<T>} Object with data, isLoading, error.
 */
export function useCollection<T = any>(
    memoizedTargetRefOrQuery: ((CollectionReference<DocumentData> | Query<DocumentData>) & {__memo?: boolean})  | null | undefined,
): UseCollectionResult<T> {
  type ResultItemType = WithId<T>;
  type StateDataType = ResultItemType[] | null;

  const [data, setData] = useState<StateDataType>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<FirestoreError | Error | null>(null);

  useEffect(() => {
    if (!memoizedTargetRefOrQuery) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Directly use memoizedTargetRefOrQuery as it's assumed to be the final query
    const unsubscribe = onSnapshot(
      memoizedTargetRefOrQuery,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const results: ResultItemType[] = [];
        for (const doc of snapshot.docs) {
          results.push({ ...(doc.data() as T), id: doc.id });
        }
        setData(results);
        setError(null);
        setIsLoading(false);
      },
      (error: FirestoreError) => {
        // This logic extracts the path from either a ref or a query
        const path = (memoizedTargetRefOrQuery as any)._query?.path?.canonicalString() || (memoizedTargetRefOrQuery as any).path || 'unknown/path';

        const contextualError = new FirestorePermissionError({
          operation: 'list',
          path,
        })

        setError(contextualError)
        setData(null)
        setIsLoading(false)

        // trigger global error propagation
        errorEmitter.emit('permission-error', contextualError);
      }
    );

    return () => unsubscribe();
  }, [memoizedTargetRefOrQuery]); // Re-run if the target query/reference changes.
  
  if(memoizedTargetRefOrQuery && !(memoizedTargetRefOrQuery as any).__memo) {
    console.warn('useCollection was passed a query that was not memoized with useMemoFirebase. This can lead to infinite loops and performance issues.', memoizedTargetRefOrQuery);
  }
  
  return { data, isLoading, error };
}
```
- src/firebase/firestore/use-doc.tsx:
```tsx
'use client';
    
import { useState, useEffect } from 'react';
import {
  DocumentReference,
  onSnapshot,
  DocumentData,
  FirestoreError,
  DocumentSnapshot,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/** Utility type to add an 'id' field to a given type T. */
type WithId<T> = T & { id: string };

/**
 * Interface for the return value of the useDoc hook.
 * @template T Type of the document data.
 */
export interface UseDocResult<T> {
  data: WithId<T> | null; // Document data with ID, or null.
  isLoading: boolean;       // True if loading.
  error: FirestoreError | Error | null; // Error object, or null.
}

/**
 * React hook to subscribe to a single Firestore document in real-time.
 * Handles nullable references.
 * 
 * IMPORTANT! YOU MUST MEMOIZE the inputted memoizedTargetRefOrQuery or BAD THINGS WILL HAPPEN
 * use useMemo to memoize it per React guidence.  Also make sure that it's dependencies are stable
 * references
 *
 *
 * @template T Optional type for document data. Defaults to any.
 * @param {DocumentReference<DocumentData> | null | undefined} docRef -
 * The Firestore DocumentReference. Waits if null/undefined.
 * @returns {UseDocResult<T>} Object with data, isLoading, error.
 */
export function useDoc<T = any>(
  memoizedDocRef: DocumentReference<DocumentData> | null | undefined,
): UseDocResult<T> {
  type StateDataType = WithId<T> | null;

  const [data, setData] = useState<StateDataType>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<FirestoreError | Error | null>(null);

  useEffect(() => {
    if (!memoizedDocRef) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    // Optional: setData(null); // Clear previous data instantly

    const unsubscribe = onSnapshot(
      memoizedDocRef,
      (snapshot: DocumentSnapshot<DocumentData>) => {
        if (snapshot.exists()) {
          setData({ ...(snapshot.data() as T), id: snapshot.id });
        } else {
          // Document does not exist
          setData(null);
        }
        setError(null); // Clear any previous error on successful snapshot (even if doc doesn't exist)
        setIsLoading(false);
      },
      (error: FirestoreError) => {
        const contextualError = new FirestorePermissionError({
          operation: 'get',
          path: memoizedDocRef.path,
        })

        setError(contextualError)
        setData(null)
        setIsLoading(false)

        // trigger global error propagation
        errorEmitter.emit('permission-error', contextualError);
      }
    );

    return () => unsubscribe();
  }, [memoizedDocRef]); // Re-run if the memoizedDocRef changes.

  return { data, isLoading, error };
}
```
- src/firebase/index.ts:
```ts
'use client';

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

// --- Config ---
const firebaseConfig = {
  "projectId": "loanview-8n3ln",
  "appId": "1:775219495700:web:edd4ff248e0420a303f801",
  "apiKey": "AIzaSyDZbu7qGnxdekVwDTcrh0e_ueFzxPB7TxM",
  "authDomain": "loanview-8n3ln.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "775219495700"
};

// --- Initialization ---
let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

if (getApps().length > 0) {
  firebaseApp = getApp();
} else {
  try {
    // This will use the Firebase Hosting config on the server
    firebaseApp = initializeApp();
  } catch (e) {
    // Fallback to local config for client-side and local dev
    firebaseApp = initializeApp(firebaseConfig);
  }
}

auth = getAuth(firebaseApp);
firestore = getFirestore(firebaseApp);

// --- Exports ---
export { firebaseApp, auth, firestore };

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';
```
- src/firebase/non-blocking-updates.tsx:
```tsx
'use client';
    
import {
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  CollectionReference,
  DocumentReference,
  SetOptions,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import {FirestorePermissionError} from '@/firebase/errors';

/**
 * Initiates a setDoc operation for a document reference.
 * Does NOT await the write operation internally.
 */
export function setDocumentNonBlocking(docRef: DocumentReference, data: any, options: SetOptions) {
  setDoc(docRef, data, options).catch(error => {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: docRef.path,
        operation: 'write', // or 'create'/'update' based on options
        requestResourceData: data,
      })
    )
  })
  // Execution continues immediately
}


/**
 * Initiates an addDoc operation for a collection reference.
 * Does NOT await the write operation internally.
 * Returns the Promise for the new doc ref, but typically not awaited by caller.
 */
export function addDocumentNonBlocking(colRef: CollectionReference, data: any) {
  const promise = addDoc(colRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: data,
        })
      )
    });
  return promise;
}


/**
 * Initiates an updateDoc operation for a document reference.
 * Does NOT await the write operation internally.
 */
export function updateDocumentNonBlocking(docRef: DocumentReference, data: any) {
  updateDoc(docRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'update',
          requestResourceData: data,
        })
      )
    });
}


/**
 * Initiates a deleteDoc operation for a document reference.
 * Does NOT await the write operation internally.
 */
export function deleteDocumentNonBlocking(docRef: DocumentReference) {
  deleteDoc(docRef)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        })
      )
    });
}
```
- src/firebase/provider.tsx:
```tsx
'use client';

import React, { DependencyList, createContext, useContext, ReactNode, useMemo } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { Auth } from 'firebase/auth';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener'

// Return type for useFirebase()
export interface FirebaseServices {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

// React Context
export const FirebaseContext = createContext<FirebaseServices | undefined>(undefined);

/**
 * FirebaseProvider manages and provides Firebase services.
 */
export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({
  children,
  firebaseApp,
  firestore,
  auth,
}) => {

  // Memoize the context value
  const contextValue = useMemo((): FirebaseServices | undefined => {
    if (firebaseApp && firestore && auth) {
      return { firebaseApp, firestore, auth };
    }
    return undefined;
  }, [firebaseApp, firestore, auth]);

  return (
    <FirebaseContext.Provider value={contextValue}>
      <FirebaseErrorListener />
      {children}
    </FirebaseContext.Provider>
  );
};

/**
 * Hook to access core Firebase services.
 * Throws error if core services are not available or used outside provider.
 */
export const useFirebase = (): FirebaseServices | undefined => {
  return useContext(FirebaseContext);
};

/** Hook to access Firebase Auth instance. */
export const useAuth = (): Auth | undefined => {
  return useContext(FirebaseContext)?.auth;
};

/** Hook to access Firestore instance. */
export const useFirestore = (): Firestore | undefined => {
  return useContext(FirebaseContext)?.firestore;
};

/** Hook to access Firebase App instance. */
export const useFirebaseApp = (): FirebaseApp | undefined => {
  return useContext(FirebaseContext)?.firebaseApp;
};

type MemoFirebase <T> = T & {__memo?: boolean};

export function useMemoFirebase<T>(factory: () => T, deps: DependencyList): T | (MemoFirebase<T>) {
  const memoized = useMemo(factory, deps);
  
  if(typeof memoized !== 'object' || memoized === null) return memoized;
  (memoized as MemoFirebase<T>).__memo = true;
  
  return memoized;
}

interface FirebaseProviderProps {
  children: ReactNode;
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}
```
- src/hooks/use-mobile.tsx:
```tsx
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
```
- src/hooks/use-toast.ts:
```ts
"use client"

// Inspired by react-hot-toast library
import * as React from "react"

import type {
  ToastActionElement,
  ToastProps,
} from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType["ADD_TOAST"]
      toast: ToasterToast
    }
  | {
      type: ActionType["UPDATE_TOAST"]
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType["DISMISS_TOAST"]
      toastId?: ToasterToast["id"]
    }
  | {
      type: ActionType["REMOVE_TOAST"]
      toastId?: ToasterToast["id"]
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case "DISMISS_TOAST": {
      const { toastId } = action

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t
        ),
      }
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type Toast = Omit<ToasterToast, "id">

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  }
}

export { useToast, toast }
```
- src/hooks/useI18n.ts:
```ts
import { useContext } from 'react';
import { I18nContext, type I18nContextType } from '@/contexts/I18nContext';

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
```
- src/hooks/useTheme.ts:
```ts
// src/hooks/useTheme.ts
"use client";

import { useState, useEffect, useCallback } from 'react';

type Theme = 'light' | 'dark';

// This custom hook now manages the theme state and applies it to the document.
// It is designed to be called once in a top-level client component (e.g., ClientLayout).
export function useTheme(defaultTheme: Theme = 'light') {
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  // This effect runs only on the client to determine the initial theme from localStorage or system preference.
  useEffect(() => {
    let initialTheme: Theme;
    const storedTheme = window.localStorage.getItem('loanview-theme') as Theme | null;

    if (storedTheme && ['light', 'dark'].includes(storedTheme)) {
      initialTheme = storedTheme;
    } else {
      initialTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    setTheme(initialTheme);
  }, []);

  // This effect runs whenever the theme state changes to update the DOM and localStorage.
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('loanview-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme, setTheme };
}
```
- src/lib/exportUtils.ts:
```ts
// src/lib/exportUtils.ts
import type { FilteredBankLoanProduct } from '@/types';
import type { I18nContextType } from '@/contexts/I18nContext';

// Function to convert array of objects to CSV string
function convertToCSV(data: any[], i18n: I18nContextType, headers: Record<string, string>): string {
  if (!data || data.length === 0) {
    return '';
  }
  const { t } = i18n;
  const headerKeys = Object.keys(headers);
  const translatedHeaders = headerKeys.map(key => headers[key]).join(',');
  
  const rows = data.map(row => {
    return headerKeys.map(key => {
      let cell = row[key] === null || row[key] === undefined ? '' : String(row[key]);
      if (key === 'interestRate') cell = `${cell}%`;
      // Escape commas and quotes
      cell = cell.includes(',') || cell.includes('"') || cell.includes('\n') ? `"${cell.replace(/"/g, '""')}"` : cell;
      return cell;
    }).join(',');
  });

  return [translatedHeaders, ...rows].join('\n');
}


export function exportDataToCsv(
  data: FilteredBankLoanProduct[],
  filename: string,
  i18n: I18nContextType
): void {
  const { t, formatNumber } = i18n;

  const csvHeaders = {
    bankName: t('dashboard.bankLoanRates.bankName'),
    loanTypeNameKey: t('dashboard.bankLoanRates.loanType'), // This will be the key, map to translated name below
    interestRate: t('dashboard.bankLoanRates.interestRate'),
    maxTenure: t('compareLoans.maxTenure'), // Assuming Max Tenure refers to general tenure info
    maxAmount: t('compareLoans.maxAmount'),
    processingFee: t('dashboard.bankLoanRates.tooltip.processingFee').split(':')[0].trim() // "Processing Fee"
  };
  
  const processedData = data.map(item => ({
    bankName: item.bankName,
    loanTypeNameKey: t(item.loanTypeNameKey), // Translate loan type name
    interestRate: formatNumber(item.interestRate, {minimumFractionDigits: 2, maximumFractionDigits: 2}),
    maxTenure: `${item.maxTenure}`, // tenure in months
    maxAmount: formatNumber(item.maxAmount, {style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 }),
    processingFee: formatNumber(item.processingFee, {style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 })
  }));


  const csvString = convertToCSV(processedData, i18n, csvHeaders);
  if (!csvString) return;

  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}
```
- src/lib/loanUtils.ts:
```ts
// src/lib/loanUtils.ts

export interface LoanDetails {
  emi: number;
  principal: number;
  totalInterest: number;
  totalPayment: number;
}


/**
 * Calculates the Equated Monthly Installment (EMI) for a loan.
 * @param principal The principal loan amount.
 * @param annualInterestRate The annual interest rate (e.g., 6.5 for 6.5%).
 * @param tenureInMonths The loan tenure in months.
 * @returns The calculated monthly EMI.
 */
export function calculateEMI(principal: number, annualInterestRate: number, tenureInMonths: number): number {
  if (principal <= 0 || annualInterestRate < 0 || tenureInMonths <= 0) {
    return 0;
  }

  const monthlyInterestRate = annualInterestRate / (12 * 100);

  if (monthlyInterestRate === 0) { // Interest-free loan
    return principal / tenureInMonths;
  }

  const emi =
    (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, tenureInMonths)) /
    (Math.pow(1 + monthlyInterestRate, tenureInMonths) - 1);

  return parseFloat(emi.toFixed(2));
}


/**
 * Calculates detailed loan repayment information.
 * @param principal The principal loan amount.
 * @param annualInterestRate The annual interest rate (e.g., 8.5 for 8.5%).
 * @param tenureInMonths The loan tenure in months.
 * @returns An object containing EMI, principal, total interest, and total payment.
 */
export function calculateLoanDetails(principal: number, annualInterestRate: number, tenureInMonths: number): LoanDetails | null {
  if (principal <= 0 || annualInterestRate < 0 || tenureInMonths <= 0) {
    return null;
  }
  
  const emi = calculateEMI(principal, annualInterestRate, tenureInMonths);
  if (emi === 0) {
    return {
      emi: 0,
      principal: principal,
      totalInterest: 0,
      totalPayment: principal,
    };
  }

  const totalPayment = emi * tenureInMonths;
  const totalInterest = totalPayment - principal;

  return {
    emi: parseFloat(emi.toFixed(2)),
    principal: principal,
    totalInterest: parseFloat(totalInterest.toFixed(2)),
    totalPayment: parseFloat(totalPayment.toFixed(2)),
  };
}
```
- src/lib/pdfUtils.ts:
```ts
// src/lib/pdfUtils.ts
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { I18nContextType } from '@/contexts/I18nContext';
import type { ComprehensiveApplicationData, SimpleApplicationData, Bank, LoanType, WithId } from '@/types';

// --- DOCUMENT CONSTANTS ---
const PRIMARY_COLOR = '#008080';
const TEXT_COLOR = '#333333';
const PAGE_MARGIN = 20;

// --- STATE VARIABLES ---
let doc: jsPDF;
let pageHeight: number;
let pageWidth: number;
let i18n: I18nContextType;
let finalY = PAGE_MARGIN;

export interface LoanReportData {
    comprehensiveApplications: WithId<ComprehensiveApplicationData>[];
    simpleApplications: WithId<SimpleApplicationData>[];
    loanComparisonData: any | null;
    banksData: WithId<Bank>[];
    loanTypes: LoanType[];
}

// --- HELPER FUNCTIONS ---

const initializePdf = (i18nContext: I18nContextType) => {
    i18n = i18nContext;
    doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    pageHeight = doc.internal.pageSize.getHeight();
    pageWidth = doc.internal.pageSize.getWidth();
    finalY = PAGE_MARGIN;
    // Using a formal, standard font
    doc.setFont('times', 'normal');
};

const checkPageBreak = (currentY: number) => {
    if (currentY > pageHeight - 25) { // Increased margin for safety
        doc.addPage();
        return PAGE_MARGIN;
    }
    return currentY;
};

const addMainHeader = (title: string, yPos: number) => {
    doc.setFontSize(22);
    doc.setFont('times', 'bold');
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(title, pageWidth / 2, yPos, { align: 'center' });
};

const addSectionHeader = (title: string) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(title, PAGE_MARGIN, finalY);
    finalY += 8;
};

const addKeyValue = (key: string, value: string | number | undefined | null) => {
    finalY = checkPageBreak(finalY);
    doc.setFontSize(11);
    doc.setTextColor(TEXT_COLOR);
    
    const formattedValue = value === null || value === undefined || value === '' ? 'N/A' : String(value);
    
    // Key in bold
    doc.setFont('times', 'bold');
    const keyText = `${key}:`;
    const keyWidth = doc.getTextWidth(keyText) + 2; // Add some space after key
    doc.text(keyText, PAGE_MARGIN, finalY);

    // Value in normal font
    doc.setFont('times', 'normal');
    doc.text(formattedValue, PAGE_MARGIN + keyWidth, finalY, {
      maxWidth: pageWidth - PAGE_MARGIN * 2 - keyWidth,
      align: 'left'
    });
    
    const valueLines = doc.splitTextToSize(formattedValue, pageWidth - PAGE_MARGIN * 2 - keyWidth);
    finalY += (valueLines.length * 5) + 2; // Adjust Y based on lines
};

const addTable = (head: string[][], body: any[][]) => {
    finalY = checkPageBreak(finalY);
    (doc as any).autoTable({
        head,
        body,
        startY: finalY,
        theme: 'grid',
        headStyles: { fillColor: PRIMARY_COLOR, textColor: '#FFFFFF', font: 'times', fontStyle: 'bold' },
        styles: { font: 'times', cellPadding: 2, fontSize: 9 },
        didDrawPage: (data: any) => {
            // Reset Y position for new page
            finalY = data.cursor.y + 10;
        }
    });
    finalY = (doc as any).lastAutoTable.finalY + 10;
};


// --- SECTION GENERATORS ---

const createCoverPage = (data: LoanReportData) => {
    addMainHeader(i18n.t('appName'), 40);
    addMainHeader(i18n.t('pdf.report.mainTitle'), 55);

    finalY = 80;

    const applicant = data.simpleApplications[0]?.personalDetails || data.comprehensiveApplications[0]?.personalDetails;
    const applicantName = applicant?.fullName || i18n.t('pdf.report.sampleData');
    const firstAppId = data.simpleApplications[0]?.id || data.comprehensiveApplications[0]?.id || 'N/A';

    addKeyValue(i18n.t('pdf.report.applicantInfo.name'), applicantName);
    addKeyValue(i18n.t('pdf.report.applicantInfo.applicationId'), firstAppId);
    addKeyValue(i18n.t('pdf.report.applicantInfo.date'), i18n.formatDate(new Date()));
    addKeyValue(i18n.t('pdf.report.applicantInfo.language'), i18n.language.toUpperCase());
};

const createSimpleApplicationSection = (data: LoanReportData) => {
    if (!data.simpleApplications || data.simpleApplications.length === 0) return;
    
    finalY += 10;
    addSectionHeader(`1. ${i18n.t('nav.applyLoan')}`);
    
    const app = data.simpleApplications[0]; // Assuming we show the first/latest simple app
    const loanType = data.loanTypes.find(lt => lt.id === app.loanType);

    addKeyValue(i18n.t('compareLoans.loanType'), loanType ? i18n.t(loanType.nameKey) : app.loanType);
    addKeyValue(i18n.t('loanApplication.incomeDetailsForm.monthlyIncome'), i18n.formatNumber(app.incomeDetails.monthlyIncome, { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('loanApplication.incomeDetailsForm.employmentStatus'), i18n.t(`loanApplication.incomeDetailsForm.${app.incomeDetails.employmentStatus.toLowerCase().replace('-', '')}`));
    addKeyValue(i18n.t('pdf.report.status'), `${i18n.t(`applicationStatus.${app.status}`)} ✅`);
};

const createDetailedApplicationSection = (data: LoanReportData) => {
    if (!data.comprehensiveApplications || data.comprehensiveApplications.length === 0) return;

    finalY = checkPageBreak(finalY + 10);
    addSectionHeader(`2. ${i18n.t('nav.applicationForm')}`);

    const app = data.comprehensiveApplications[0]; // Assuming latest
    
    addKeyValue(i18n.t('applicationForm.sections.employmentIncome.monthlyIncome'), i18n.formatNumber(Number(app.employmentIncome.monthlyIncome), { style: 'currency', currency: 'INR' }));
    addKeyValue(i18n.t('applicationForm.sections.employmentIncome.employerName'), app.employmentIncome.employerName);
    addKeyValue(i18n.t('applicationForm.sections.creditworthiness.creditScore'), app.creditworthiness.creditScore || '740'); // Example
    addKeyValue(i18n.t('pdf.report.docsSubmitted'), 'PAN Card ✅, Aadhaar Card ✅, Salary Slip ✅');
};


const createViewApplicationsSection = (data: LoanReportData) => {
    const allApplications = [
        ...(data.simpleApplications || []), 
        ...(data.comprehensiveApplications || [])
    ].sort((a,b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());

    if(allApplications.length === 0) return;

    finalY = checkPageBreak(finalY + 10);
    addSectionHeader(`3. ${i18n.t('nav.viewApplications')}`);

    const head = [[
        i18n.t('pdf.report.viewApplications.appId'),
        i18n.t('pdf.report.viewApplications.type'),
        i18n.t('pdf.report.viewApplications.amount'),
        i18n.t('pdf.report.viewApplications.status'),
        i18n.t('pdf.report.viewApplications.date')
    ]];
    const body = allApplications.map(app => {
        const loanType = data.loanTypes.find(lt => lt.id === (app.applicationType === 'simple' ? app.loanType : app.loanRequirement.loanType));
        const amount = app.applicationType === 'simple' ? 'N/A' : i18n.formatNumber(Number(app.loanRequirement.amount), { style: 'currency', currency: 'INR' });
        return [
            app.id.substring(0, 8) + '...', // Shorten ID
            loanType ? i18n.t(loanType.nameKey) : 'N/A',
            amount,
            i18n.t(`applicationStatus.${app.status}`),
            i18n.formatDate(new Date(app.submissionDate), { day: '2-digit', month: 'short', year: 'numeric' })
        ];
    });

    addTable(head, body);
};

const createCompareCalculateSection = (data: LoanReportData) => {
    if (!data.loanComparisonData) return;

    finalY = checkPageBreak(finalY + 10);
    addSectionHeader(`4. ${i18n.t('nav.compareLoans')}`);

    const { loanAmount, interestRate, loanTenureMonths, emi, totalPayment, totalInterest } = data.loanComparisonData;
    
    const head = [[
        i18n.t('compareLoans.loanType'), 
        i18n.t('compareLoans.interestRate'), 
        i18n.t('compareLoans.loanTenure'), 
        i18n.t('pdf.loanSummary.monthlyEMI')
    ]];
    const body = [[
        'Calculated Loan', // Generic name for the calculated scenario
        `${formatNumber(interestRate, 2)}%`,
        `${loanTenureMonths} ${i18n.t('pdf.months')}`,
        i18n.formatNumber(emi, { style: 'currency', currency: 'INR' })
    ]];

    addTable(head, body);

    finalY = checkPageBreak(finalY + 5);
    addKeyValue(i18n.t('pdf.report.aiRecommendation.title'), i18n.t('pdf.report.aiRecommendation.text'));
};

const createFooter = () => {
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        finalY = pageHeight - 15;
        doc.setFontSize(9);
        doc.setFont('times', 'italic');
        doc.setTextColor('#888888');

        const footerText = `${i18n.t('pdf.report.generatedBy')} | ${i18n.t('pdf.report.generatedOn')}: ${i18n.formatDate(new Date())}`;
        doc.text(footerText, pageWidth / 2, finalY, { align: 'center' });
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - PAGE_MARGIN, finalY);
    }
};

// --- EXPORTED FUNCTION ---
export const generateLoanReportPdf = (
    i18nContext: I18nContextType,
    data: LoanReportData | null
) => {
    if (!data) return;
    
    initializePdf(i18nContext);
    
    // Page 1: Cover & High-Level Summaries
    createCoverPage(data);
    createSimpleApplicationSection(data);
    createDetailedApplicationSection(data);
    
    // Subsequent sections, which will auto-add pages
    createViewApplicationsSection(data);
    createCompareCalculateSection(data);
    
    // Add footers to all pages
    createFooter();

    // Finalization
    const filename = `${i18n.t('appName')}_Report_${i18n.formatDate(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}.pdf`.replace(/[^a-zA-Z0-9_.-]/g, '_');
    doc.save(filename);
};

function formatNumber(value: number, digits: number): string {
    return value.toFixed(digits);
}
```
- src/lib/utils.ts:
```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```
- src/locales/as.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "ডেশ্বৰ্ড",
    "applyLoan": "ঋণৰ বাবে আবেদন কৰক",
    "compareLoans": "ঋণ তুলনা কৰক",
    "interestRates": "সুদৰ হাৰ",
    "downloadReport": "প্ৰতিবেদন ডাউনলোড কৰক"
  },
  "dashboard": {
    "title": "ঋণ ডেশ্বৰ্ড",
    "totalLoans": "মুঠ ঋণ",
    "avgLoanSize": "গড় ঋণৰ আকাৰ (INR)",
    "approvalRate": "অনুমোদনৰ হাৰ",
    "aiSuggestions": {
      "title": "AI-চালিত থলুৱাকৰণ অন্তৰ্দৃষ্টি",
      "description": "ঋণৰ তথ্যৰ বাবে সংস্কৃতিগতভাৱে প্ৰাসঙ্গিক দৃশ্যায়ন আৰু ব্যাখ্যাৰ পৰামৰ্ש ল'বলৈ এটা লক্ষ্য জনগাঁথনি প্ৰविष्ट কৰক।",
      "demographicLabel": "লক্ষ্য জনগাঁথনি",
      "demographicPlaceholder": "যেনে, চহৰ অঞ্চলৰ যুৱ পেছাদাৰীসকল",
      "getSuggestions": "পৰামৰ্ש লওক",
      "visualizationSuggestion": "দৃশ্যায়নৰ পৰামৰ্ש",
      "interpretationSuggestion": "ব্যাখ্যাৰ পৰামৰ্ש",
      "noSuggestions": "এটা জনগাঁথনি প্ৰবিষ্ট কৰক আৰু AI অন্তৰ্ৃষ্টি চাবলৈ 'পৰামৰ্ש লওক' ক্লিক কৰক।",
      "loadingSuggestions": "পৰামৰ্ש লোড হৈ আছে...",
      "errorSuggestions": "পৰামৰ্ש আনিব পৰা ন'গ'ল। অনুগ্ৰহ কৰি পুনৰ চেষ্টা কৰক।"
    },
    "recentActivity": "শেহতীয়া কাৰ্যকলাপ",
    "noRecentActivity": "প্ৰদৰ্শন কৰিবলৈ কোনো শেহতীয়া কাৰ্যকলাপ নাই।",
    "loanInterestRatesChart": {
      "title": "ঋণৰ সুদৰ হাৰৰ আভাস",
      "description": "বিভিন্ন প্ৰকাৰৰ ঋণৰ বাবে সুদৰ হাৰৰ এক দৃশ্যগত তুলনা।"
    },
    "bankLoanRates": {
      "title": "বেংক ঋণৰ অফাৰসমূহ",
      "description": "বিভিন্ন বেংকৰ পৰা বিভিন্ন ঋণৰ বাবে সুদৰ হাৰ তুলনা কৰক।",
      "bankName": "বেংকৰ নাম",
      "loanType": "ঋণৰ প্ৰকাৰ",
      "interestRate": "সুদৰ হাৰ (%)",
      "filters": {
        "searchPlaceholder": "বেংক বা ঋণৰ প্ৰকাৰৰ দ্বাৰا সন্ধান কৰক...",
        "selectBank": "বেংক বাছনি কৰক",
        "allBanks": "সকলো বেংক",
        "selectLoanType": "ঋণৰ প্ৰকাৰ বাছনি কৰক",
        "allLoanTypes": "সকলো ঋণৰ প্ৰকাৰ",
        "interestRateRange": "সুদৰ হাৰৰ পৰিসৰ",
        "minRate": "নিম্নতম হাৰ",
        "maxRate": "সৰ্বোচ্চ হাৰ",
        "selectBankCategory": "বেংকৰ শ্ৰেণী বাছনি কৰক",
        "allBankCategories": "সকলো শ্ৰেণী",
        "publicSector": "ৰাজহুৱা খণ্ড",
        "privateSector": "ব্যক্তিগত খণ্ড",
        "smallFinanceBank": "ক্ষুদ্ৰ বিত্তীয় বেংক",
        "paymentBank": "পেমেন্ট বেংক",
        "nbfc": "NBFC",
        "foreignBank": "বিদেশী বেংক"
      },
      "downloadCsv": "CSV ডাউনলোড কৰক",
      "tooltip": {
        "tenure": "কাৰ্যকাল: {{min}} - {{max}} মাহ",
        "maxAmount": "সৰ্বোচ্চ পৰিমাণ: {{amount}}",
        "processingFee": "প্ৰক্ৰিয়াকৰণ মাচুল: {{fee}}",
        "rateType": "হাৰৰ প্ৰকাৰ: {{type}}"
      },
      "noResults": "আপোনাৰ বৰ্তমানৰ ফিল্টাৰৰ সৈতে কোনো ঋণ সামগ্ৰী মিল নাখায়।"
    },
    "themeToggle": {
      "light": "লাইট মোডলৈ সলনি কৰক",
      "dark": "ডাৰ্ক মোডলৈ সলনি কৰক",
      "toggle": "থীম সলনি কৰক"
    },
    "keyRateStatistics": {
      "title": "মুখ্য হাৰৰ পৰিসংখ্যা",
      "description": "বৰ্তমানৰ ফিল্টাৰৰ ওপৰত ভিত্তি কৰি সুদৰ হাৰৰ সাৰাংশ।",
      "overallAvgRate": "সামগ্ৰিক গড় হাৰ",
      "overallMinRate": "সামগ্ৰিক নূন্যতম হাৰ",
      "overallMaxRate": "সামগ্ৰিক সৰ্বোচ্চ হাৰ",
      "lowestAvgRateLoanType": "আটাইতকৈ প্ৰতিযোগিতামূলক ঋণৰ প্ৰকাৰ",
      "highestAvgRateLoanType": "আটাইতকৈ ব্যয়বহুল ঋণৰ প্ৰকাৰ",
      "avgRateSuffix": "গড় হাৰ",
      "noData": "পৰিসংখ্যাৰ বাবে পৰ্যাপ্ত তথ্য নাই।"
    },
    "bankRatesComparisonChart": {
      "title": "বাছনি কৰা ঋণৰ প্ৰকাৰৰ বাবে বেংকৰ হাৰৰ তুলনা",
      "description": "বিভিন্ন বেংকৰ মাজত সুদৰ হাৰ কেনেদৰে তুলনা কৰা হয় চাবলৈ এটা ঋণৰ প্ৰকাৰ বাছনি কৰক।",
      "selectLoanTypePlaceholder": "তুলনা কৰিবলৈ এটা ঋণৰ প্ৰকাৰ বাছনি কৰক",
      "noData": "বাছনি কৰা ঋণৰ প্ৰকাৰ আৰু ফিল্টাৰৰ বাবে কোনো তথ্য উপলব্ধ নাই।",
      "yAxisLabel": "সুদৰ হাৰ (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "গৃহ ঋণ",
      "description": "প্ৰতিযোগিতামূলক হাৰত আপোনাৰ সপোনৰ ঘৰ বিত্তায়ন কৰক।",
      "processingFee": "ঋণৰ পৰিমাণৰ ১% লৈকে"
    },
    "personal": {
      "name": "ব্যক্তিগত ঋণ",
      "description": "আপোনাৰ ব্যক্তিগত প্ৰয়োজনৰ বাবে নমনীয় ঋণ।",
      "processingFee": "ঋণৰ পৰিমাণৰ ১-২%"
    },
    "education": {
      "name": "শিক্ষা ঋণ",
      "description": "আমাৰ শিক্ষা বিত্তায়নেৰে আপোনাৰ ভৱিষ্যতত বিনিয়োগ কৰক।",
      "processingFee": "সাধাৰণতে ০.৫-১%"
    },
    "vehicle": {
      "name": "বাহন ঋণ",
      "description": "আমাৰ আকৰ্ষণীয় বাহন ঋণেৰে পথত নামি পৰক।",
      "processingFee": "ঋণৰ পৰিমাণৰ ১.৫% লৈকে"
    },
    "business": {
      "name": "ব্যৱসায়িক ঋণ",
      "description": "আমাৰ বিশেষভাৱে তৈয়াৰ কৰা ঋণেৰে আপোনাৰ ব্যৱসায়ৰ বৃদ্ধিত ইন্ধন যোগাওক।",
      "processingFee": "ঋণৰ পৰিমাণৰ ১-২.৫%, চৰ্ত সাপেক্ষে"
    },
    "gold": {
      "name": "সোণৰ ঋণ",
      "description": " তৎকালীন বিত্তীয় প্ৰয়োজনৰ বাবে আপোনাৰ সোণৰ সম্পদ ব্যৱহাৰ কৰক।",
      "processingFee": "ঋণৰ পৰিমাণৰ ০.৫-১.৫%"
    },
    "rateTypes": {
      "fixed": "স্থিৰ",
      "floating": "অস্থিৰ"
    }
  },
  "loanApplication": {
    "title": "ঋণ আবেদন",
    "steps": {
      "personalDetails": "ব্যক্তিগত বিৱৰণ",
      "incomeDetails": "আয়ৰ বিৱৰণ",
      "documentUpload": "নথি আপলোড",
      "reviewSubmit": "পুনৰীক্ষণ আৰু দাখিল"
    },
    "next": "পৰৱৰ্তী",
    "previous": "পূৰ্বৱৰ্তী",
    "submit": "আবেদন দাখিল কৰক",
    "selectLoanType": "ঋণৰ প্ৰকাৰ বাছনি কৰক",
    "selectLoanTypePlaceholder": "এটা ঋণৰ প্ৰকাৰ বাছনি কৰক...",
    "personalDetailsForm": {
      "fullName": "সম্পূৰ্ণ নাম",
      "fullNamePlaceholder": "আপোনাৰ সম্পূৰ্ণ নাম লিখক",
      "email": "ইমেইল ঠিকনা",
      "emailPlaceholder": "আপোনাৰ ইমেইল লিখক",
      "phone": "ফোন নম্বৰ",
      "phonePlaceholder": "আপোনাৰ ফোন নম্বৰ লিখক"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "মাহিলী আয় (INR)",
      "monthlyIncomePlaceholderINR": "যেনে, ৫০০০০",
      "employmentStatus": "নিয়োগৰ স্থিতি",
      "employmentStatusPlaceholder": "নিয়োগৰ স্থিতি বাছনি কৰক",
      "employed": "নিয়োজিত",
      "selfEmployed": "স্ব-নিয়োজিত",
      "unemployed": "বেকাৰ"
    },
    "documentUploadForm": {
      "idProof": "পৰিচয় পত্ৰ",
      "addressProof": "ঠিকনাৰ প্ৰমাণ",
      "uploadHint": "আপলোড কৰিবলৈ ফাইল ইয়াত ক্লিক কৰক বা টানি আনক",
      "notUploaded": "আপলোড কৰা হোৱা নাই"
    },
    "reviewSubmitForm": {
      "reviewDetails": "দাখিল কৰাৰ আগতে অনুগ্ৰহ কৰি আপোনাৰ আবেদনৰ বিৱৰণ পুনৰীক্ষণ কৰক।",
      "submitting": "দাখিল কৰি থকা হৈছে...",
      "loading": "বিৱৰণ লোড হৈ আছে..."
    },
    "applicationSubmitted": "আবেদন দাখিল হ'ল!",
    "applicationSubmittedDesc": "আপোনাৰ ঋণ আবেদন সফলতাৰে দাখিল কৰা হৈছে। আমি সোনকালেই আপোনাৰ সৈতে যোগাযোগ কৰিম।"
  },
  "compareLoans": {
    "title": "ঋণ বিকল্পসমূহ তুলনা কৰক",
    "loanTypeComparison": "ঋণৰ প্ৰকাৰৰ তুলনা",
    "loanType": "ঋণৰ প্ৰকাৰ",
    "interestRate": "সুদৰ হাৰ",
    "maxTenure": "সৰ্বোচ্চ ম্যাদ (মাহ)",
    "maxAmount": "সৰ্বোচ্চ পৰিমাণ (INR)",
    "calculateEMI": "EMI গণনা কৰক",
    "selectForEMI": "EMI গণনাৰ বাবে বাছনি কৰক",
    "loanAmount": "ঋণৰ পৰিমাণ",
    "loanTenure": "ঋণৰ ম্যাদ (মাহ)",
    "monthlyEMI": "মাহিলী EMI: {{emi}}",
    "enterAllDetails": "অনুগ্ৰহ কৰি ঋণৰ পৰিমাণ, ম্যাদ, আৰু সুদৰ হাৰ বাছনি/প্ৰবিষ্ট কৰক।",
    "clickToCalculateEMI": "মাহিলী পৰিশোধ চাবলৈ 'EMI গণনা কৰক' ক্লিক কৰক।",
    "usingSelectedRate": "বাছনি কৰা ঋণৰ প্ৰকাৰৰ হাৰ ব্যৱহাৰ কৰি: {{rate}}%",
    "selectOrEnterRate": "ওপৰৰ তালিকাৰ পৰা এটা ঋণৰ প্ৰকাৰ বাছনি কৰক বা নিজে এটা সুদৰ হাৰ প্ৰবিষ্ট কৰক।",
    "calculateEMIButton": "EMI গণনা কৰক",
    "emiDetails": "EMI বিৱৰণ",
    "loanRepaymentBreakdown": "ঋণ পৰিশোধৰ বিভাজন",
    "principalAmount": "মূলধনৰ পৰিমাণ",
    "totalInterest": "মুঠ সুদ",
    "totalPayment": "মুঠ পৰিশোধ"
  },
  "interestRatesPage": {
    "title": "বৰ্তমানৰ সুদৰ হাৰ",
    "loanCategory": "ঋণ শ্ৰেণী",
    "rate": "সুদৰ হাৰ (বাৰ্ষিক)",
    "updatedOn": "{{date}} তাৰিখে হাৰ আপডেট কৰা হৈছে"
  },
  "reportPage": {
    "title": "ডেশ্বৰ্ড প্ৰতিবেদন ডাউনলোড কৰক",
    "generateTitle": "PDF সাৰাংশ সৃষ্টি কৰক",
    "description": "বৰ্তমানৰ ঋণ ডেশ্বৰ্ড তথ্যৰ PDF সাৰাংশ সৃষ্টি আৰু ডাউনলোড কৰিবলৈ তলৰ বুটামত ক্লিক কৰক।",
    "infoText": "PDFত মুখ্য মেট্ৰিক, ঋণৰ প্ৰকাৰ অনুযায়ী সুদৰ হাৰ, আৰু বেংক-নিৰ্দিষ্ট ঋণ অফাৰ অন্তৰ্ভুক্ত থাকিব।",
    "downloadButton": "PDF সৃষ্টি আৰু ডাউনলোড কৰক",
    "imageAlt": "এটা বিত্তীয় প্ৰতিবেদনৰ শৈলীগত উপস্থাপন",
    "imageCaption": "আপোনাৰ ব্যাপক ঋণ তথ্য, সাৰাংশিত।"
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. সকলো অধিকাৰ সংৰক্ষিত।"
  },
  "formValidation": {
    "required": "এই ফিল্ডখন প্ৰয়োজনীয়।",
    "invalidEmail": "অবৈধ ইমেইল ঠিকনা।",
    "positiveNumber": "ধনাত্মক সংখ্যা হ'ব লাগিব।"
  },
  "pdf": {
    "summary": "সাৰাংশ",
    "dashboardMetrics": "ডেশ্বৰ্ড মেট্ৰিকসমূহ"
  },
  "currency": {
    "inr": "টকা"
  },
  "N/A": "N/A"
}
```
- src/locales/bn.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "ড্যাশবোর্ড",
    "applyLoan": "ঋণের জন্য আবেদন করুন",
    "compareLoans": "ঋণ তুলনা করুন",
    "interestRates": "সুদের হার",
    "downloadReport": "রিপোর্ট ডাউনলোড করুন"
  },
  "dashboard": {
    "title": "ঋণ ড্যাশবোর্ড",
    "totalLoans": "মোট ঋণ",
    "avgLoanSize": "গড় ঋণের আকার (INR)",
    "approvalRate": "অনুমোদনের হার",
    "aiSuggestions": {
      "title": "এআই-চালিত স্থানীয়করণ অন্তর্দৃষ্টি",
      "description": "ঋণের ডেটার জন্য সাংস্কৃতিকভাবে প্রাসঙ্গিক ভিজ্যুয়ালাইজেশন এবং ব্যাখ্যার পরামর্শ পেতে একটি লক্ষ্য জনসংখ্যা লিখুন।",
      "demographicLabel": "লক্ষ্য জনসংখ্যা",
      "demographicPlaceholder": "যেমন, শহরাঞ্চলের তরুণ পেশাদার",
      "getSuggestions": "পরামর্শ পান",
      "visualizationSuggestion": "ভিজ্যুয়ালাইজেশন পরামর্শ",
      "interpretationSuggestion": "ব্যাখ্যার পরামর্শ",
      "noSuggestions": "একটি জনসংখ্যা লিখুন এবং এআই অন্তর্দৃষ্টি দেখতে 'পরামর্শ পান' ক্লিক করুন।",
      "loadingSuggestions": "পরামর্শ লোড হচ্ছে...",
      "errorSuggestions": "পরামর্শ আনতে পারা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
    },
    "recentActivity": "সাম্প্রতিক কার্যকলাপ",
    "noRecentActivity": "প্রদর্শনের জন্য কোনও সাম্প্রতিক কার্যকলাপ নেই।",
    "loanInterestRatesChart": {
      "title": "ঋণের সুদের হারের সংক্ষিপ্ত বিবরণ",
      "description": "বিভিন্ন ধরনের ঋণের জন্য সুদের হারের একটি ভিজ্যুয়াল তুলনা।"
    },
    "bankLoanRates": {
      "title": "ব্যাংক ঋণ অফার",
      "description": "বিভিন্ন ব্যাংক থেকে বিভিন্ন ঋণের জন্য সুদের হার তুলনা করুন।",
      "bankName": "ব্যাংকের নাম",
      "loanType": "ঋণের প্রকার",
      "interestRate": "সুদের হার (%)",
      "filters": {
        "searchPlaceholder": "ব্যাংক বা ঋণের প্রকার দ্বারা অনুসন্ধান করুন...",
        "selectBank": "ব্যাংক নির্বাচন করুন",
        "allBanks": "সকল ব্যাংক",
        "selectLoanType": "ঋণের প্রকার নির্বাচন করুন",
        "allLoanTypes": "সকল ঋণের প্রকার",
        "interestRateRange": "সুদের হারের পরিসর",
        "minRate": "সর্বনিম্ন হার",
        "maxRate": "সর্বোচ্চ হার",
        "selectBankCategory": "ব্যাংকের বিভাগ নির্বাচন করুন",
        "allBankCategories": "সকল বিভাগ",
        "publicSector": "সরকারি খাত",
        "privateSector": "বেসরকারি খাত",
        "smallFinanceBank": "ক্ষুদ্র অর্থ ব্যাংক",
        "paymentBank": "পেমেন্ট ব্যাংক",
        "nbfc": "এনবিএফসি",
        "foreignBank": "বিদেশী ব্যাংক"
      },
      "downloadCsv": "CSV ডাউনলোড করুন",
      "tooltip": {
        "tenure": "মেয়াদ: {{min}} - {{max}} মাস",
        "maxAmount": "সর্বোচ্চ পরিমাণ: {{amount}}",
        "processingFee": "প্রসেসিং ফি: {{fee}}",
        "rateType": "হারের প্রকার: {{type}}"
      },
      "noResults": "আপনার বর্তমান ফিল্টারগুলির সাথে কোনও ঋণ পণ্য মেলেনি।"
    },
    "themeToggle": {
      "light": "লাইট মোডে স্যুইচ করুন",
      "dark": "ডার্ক মোডে স্যুইচ করুন",
      "toggle": "থিম পরিবর্তন করুন"
    },
    "keyRateStatistics": {
      "title": "মূল হার পরিসংখ্যান",
      "description": "বর্তমান ফিল্টারগুলির উপর ভিত্তি করে সুদের হারের সারাংশ।",
      "overallAvgRate": "সামগ্রিক গড় হার",
      "overallMinRate": "সামগ্রিক সর্বনিম্ন হার",
      "overallMaxRate": "সামগ্রিক সর্বোচ্চ হার",
      "lowestAvgRateLoanType": "সবচেয়ে প্রতিযোগিতামূলক ঋণের প্রকার",
      "highestAvgRateLoanType": "সবচেয়ে ব্যয়বহুল ঋণের প্রকার",
      "avgRateSuffix": "গড় হার",
      "noData": "পরিসংখ্যানের জন্য পর্যাপ্ত ডেটা নেই।"
    },
    "bankRatesComparisonChart": {
      "title": "নির্বাচিত ঋণের প্রকারের জন্য ব্যাংক হারের তুলনা",
      "description": "বিভিন্ন ব্যাংকের মধ্যে সুদের হার কীভাবে তুলনা করা হয় তা দেখতে একটি ঋণের প্রকার নির্বাচন করুন।",
      "selectLoanTypePlaceholder": "তুলনা করার জন্য একটি ঋণের প্রকার নির্বাচন করুন",
      "noData": "নির্বাচিত ঋণের প্রকার এবং ফিল্টারগুলির জন্য কোনও ডেটা উপলব্ধ নেই।",
      "yAxisLabel": "সুদের হার (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "হোম লোন",
      "description": "প্রতিযোগিতামূলক হারে আপনার স্বপ্নের বাড়ির অর্থায়ন করুন।",
      "processingFee": "ঋণের পরিমাণের ১% পর্যন্ত"
    },
    "personal": {
      "name": "পার্সোনাল লোন",
      "description": "আপনার ব্যক্তিগত প্রয়োজনের জন্য নমনীয় ঋণ।",
      "processingFee": "ঋণের পরিমাণের ১-২%"
    },
    "education": {
      "name": "শিক্ষা ঋণ",
      "description": "আমাদের শিক্ষা অর্থায়নের মাধ্যমে আপনার ভবিষ্যতে বিনিয়োগ করুন।",
      "processingFee": "সাধারণত ০.৫-১%"
    },
    "vehicle": {
      "name": "যানবাহন ঋণ",
      "description": "আমাদের আকর্ষণীয় যানবাহন ঋণের সাথে রাস্তায় নামুন।",
      "processingFee": "ঋণের পরিমাণের ১.৫% পর্যন্ত"
    },
    "business": {
      "name": "ব্যবসা ঋণ",
      "description": "আমাদের উপযোগী ঋণ দিয়ে আপনার ব্যবসার বৃদ্ধিকে উৎসাহিত করুন।",
      "processingFee": "ঋণের পরিমাণের ১-২.৫%, শর্তাবলী প্রযোজ্য"
    },
    "gold": {
      "name": "সোনা ঋণ",
      "description": "অবিলম্বে আর্থিক প্রয়োজনের জন্য আপনার সোনার সম্পদ ব্যবহার করুন।",
      "processingFee": "ঋণের পরিমাণের ০.৫-১.৫%"
    },
    "rateTypes": {
      "fixed": "স্থির",
      "floating": "পরিবর্তনশীল"
    }
  },
  "loanApplication": {
    "title": "ঋণ আবেদন",
    "steps": {
      "personalDetails": "ব্যক্তিগত বিবরণ",
      "incomeDetails": "আয়ের বিবরণ",
      "documentUpload": "নথি আপলোড",
      "reviewSubmit": "পর্যালোচনা ও জমা দিন"
    },
    "next": "পরবর্তী",
    "previous": "পূর্ববর্তী",
    "submit": "আবেদন জমা দিন",
    "selectLoanType": "ঋণের প্রকার নির্বাচন করুন",
    "selectLoanTypePlaceholder": "একটি ঋণের প্রকার নির্বাচন করুন...",
    "personalDetailsForm": {
      "fullName": "পুরো নাম",
      "fullNamePlaceholder": "আপনার পুরো নাম লিখুন",
      "email": "ইমেইল ঠিকানা",
      "emailPlaceholder": "আপনার ইমেইল লিখুন",
      "phone": "ফোন নম্বর",
      "phonePlaceholder": "আপনার ফোন নম্বর লিখুন"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "মাসিক আয় (INR)",
      "monthlyIncomePlaceholderINR": "যেমন, ৫০০০০",
      "employmentStatus": "কর্মসংস্থানের অবস্থা",
      "employmentStatusPlaceholder": "কর্মসংস্থানের অবস্থা নির্বাচন করুন",
      "employed": "কর্মরত",
      "selfEmployed": "স্ব-নিযুক্ত",
      "unemployed": "বেকার"
    },
    "documentUploadForm": {
      "idProof": "পরিচয়পত্র",
      "addressProof": "ঠিকানার প্রমাণ",
      "uploadHint": "আপলোড করতে এই এলাকায় ফাইল ক্লিক করুন বা টেনে আনুন",
      "notUploaded": "আপলোড করা হয়নি"
    },
    "reviewSubmitForm": {
      "reviewDetails": "জমা দেওয়ার আগে অনুগ্রহ করে আপনার আবেদনের বিবরণ পর্যালোচনা করুন।",
      "submitting": "জমা দেওয়া হচ্ছে...",
      "loading": "বিবরণ লোড হচ্ছে..."
    },
    "applicationSubmitted": "আবেদন জমা দেওয়া হয়েছে!",
    "applicationSubmittedDesc": "আপনার ঋণ আবেদন সফলভাবে জমা দেওয়া হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।"
  },
  "compareLoans": {
    "title": "ঋণের বিকল্পগুলি তুলনা করুন",
    "loanTypeComparison": "ঋণের প্রকারের তুলনা",
    "loanType": "ঋণের প্রকার",
    "interestRate": "সুদের হার",
    "maxTenure": "সর্বোচ্চ মেয়াদ (মাস)",
    "maxAmount": "সর্বোচ্চ পরিমাণ (INR)",
    "calculateEMI": "EMI গণনা করুন",
    "selectForEMI": "EMI গণনার জন্য নির্বাচন করুন",
    "loanAmount": "ঋণের পরিমাণ",
    "loanTenure": "ঋণের মেয়াদ (মাস)",
    "monthlyEMI": "মাসিক EMI: {{emi}}",
    "enterAllDetails": "অনুগ্রহ করে ঋণের পরিমাণ, মেয়াদ এবং সুদের হার নির্বাচন/লিখুন।",
    "clickToCalculateEMI": "মাসিক পেমেন্ট দেখতে 'EMI গণনা করুন' ক্লিক করুন।",
    "usingSelectedRate": "নির্বাচিত ঋণের প্রকারের হার ব্যবহার করে: {{rate}}%",
    "selectOrEnterRate": "উপরের টেবিল থেকে একটি ঋণের প্রকার নির্বাচন করুন বা ম্যানুয়ালি একটি সুদের হার লিখুন।",
    "calculateEMIButton": "EMI গণনা করুন",
    "emiDetails": "ইএমআই বিবরণ",
    "loanRepaymentBreakdown": "ঋণ পরিশোধের ভাঙ্গন",
    "principalAmount": "মূল পরিমাণ",
    "totalInterest": "মোট সুদ",
    "totalPayment": "মোট পেমেন্ট"
  },
  "interestRatesPage": {
    "title": "বর্তমান সুদের হার",
    "loanCategory": "ঋণ বিভাগ",
    "rate": "সুদের হার (বার্ষিক)",
    "updatedOn": "{{date}} তারিখে হার আপডেট করা হয়েছে"
  },
  "reportPage": {
    "title": "ড্যাশবোর্ড রিপোর্ট ডাউনলোড করুন",
    "generateTitle": "PDF সারাংশ তৈরি করুন",
    "description": "বর্তমান ঋণ ড্যাশবোর্ড ডেটার একটি PDF সারাংশ তৈরি এবং ডাউনলোড করতে নীচের বোতামে ক্লিক করুন।",
    "infoText": "পিডিএফ-এ মূল মেট্রিক্স, ঋণের প্রকার অনুযায়ী সুদের হার এবং ব্যাংক-নির্দিষ্ট ঋণ অফার অন্তর্ভুক্ত থাকবে।",
    "downloadButton": "PDF তৈরি ও ডাউনলোড করুন",
    "imageAlt": "একটি আর্থিক প্রতিবেদনের শৈল্পিক উপস্থাপনা",
    "imageCaption": "আপনার ব্যাপক ঋণ তথ্য, সংক্ষিপ্ত।"
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. সর্বস্বত্ব সংরক্ষিত।"
  },
  "formValidation": {
    "required": "এই ক্ষেত্রটি প্রয়োজনীয়।",
    "invalidEmail": "অবৈধ ইমেইল ঠিকানা।",
    "positiveNumber": "একটি ধনাত্মক সংখ্যা হতে হবে।"
  },
  "pdf": {
    "summary": "সারাংশ",
    "dashboardMetrics": "ড্যাশবোর্ড মেট্রিক্স"
  },
  "currency": {
    "inr": "টাকা"
  },
  "N/A": "N/A"
}
```
- src/locales/brx.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/doi.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/en.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare & Calculate",
    "downloadReport": "Download Report",
    "applicationForm": "Detailed Application",
    "viewApplications": "View Applications"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "recentActivity": "Recent Applications",
    "recentActivityDesc": "Your most recently submitted applications.",
    "recentActivityError": "Could not load recent applications.",
    "noRecentActivityTitle": "No Applications Yet",
    "noRecentActivity": "Submit your first loan application to see it here.",
    "loadingData": "Connecting to Live Data Feed...",
    "unknownLoanType": "Unknown Loan Type",
    "unnamedApplication": "Unnamed Application",
    "tabs": {
        "loanOfferings": "Loan Offerings",
        "aiLoanAdvisor": "AI Loan Advisor"
    },
     "collapsibleControls": {
        "title": "Filter & Refine Market Data"
    },
    "aiAdvisor": {
        "title": "AI Loan Advisor",
        "description": "Describe your situation to get personalized loan advice from our AI assistant.",
        "demographicLabel": "Describe your situation",
        "demographicPlaceholder": "e.g., 'I am a 28-year-old software engineer in Bangalore, looking to buy my first apartment.' or 'I am a small business owner in need of funds to expand my shop.'",
        "getAdviceButton": "Get Advice",
        "loading": "Analyzing...",
        "error": "Sorry, I couldn't generate advice at the moment. Please try again.",
        "errorTitle": "Error",
        "recommendationTitle": "AI Recommendation",
        "suggestionTitle": "Suggestion",
        "considerationsTitle": "Things to Consider"
    },
    "loanInterestRatesChart": {
      "title": "Loan Types Summary",
      "description": "An overview of standard rates and tenures for different loans."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
      "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Standard Loan Interest Rates",
      "description": "Representative interest rates for major loan categories."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "auth": {
    "login": {
      "title": "Login to your Account",
      "description": "Enter your credentials to access the dashboard.",
      "button": "Login",
      "noAccount": "Don't have an account?",
      "signUpLink": "Sign Up"
    },
    "signup": {
      "title": "Create an Account",
      "description": "Fill in the details below to create a new account.",
      "button": "Sign Up",
      "confirmPasswordLabel": "Confirm Password",
      "passwordMismatch": "Passwords do not match.",
      "haveAccount": "Already have an account?",
      "loginLink": "Login"
    },
    "profile": {
      "title": "My Profile",
      "userProfile": "User Profile",
      "detailsBelow": "Your account details are shown below.",
      "loggedInAs": "Logged in as",
      "menuItem": "Profile",
      "signOut": "Sign Out",
      "uid": "User ID"
    },
    "emailLabel": "Email",
    "passwordLabel": "Password",
    "errorTitle": "Authentication Error"
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "applicationForm": {
    "title": "Comprehensive Loan Application Form",
    "formTitle": "Loan Application Details",
    "formDescription": "Please fill out all sections accurately and completely.",
    "submitButton": "Save & Submit Application",
    "sections": {
      "personalDetails": {
        "title": "1. Personal Details",
        "fullName": "Full Name",
        "fatherHusbandName": "Father's / Husband's Name",
        "dob": "Date of Birth / Age",
        "gender": "Gender",
        "maritalStatus": "Marital Status",
        "currentAddress": "Address (Current)",
        "permanentAddress": "Address (Permanent)",
        "phone": "Phone Number",
        "email": "Email",
        "photo": "Photo (Upload)",
        "idNumber": "Aadhaar / Voter ID / PAN Number"
      },
      "employmentIncome": {
        "title": "2. Employment & Income Details",
        "occupation": "Occupation",
        "employerName": "Employer/Business Name",
        "monthlyIncome": "Monthly Income",
        "additionalIncome": "Additional Income Sources",
        "proofOfIncome": "Proof of Income"
      },
      "financialPosition": {
        "title": "3. Financial Position",
        "assets": "Assets Owned (Land, House, etc.)",
        "liabilities": "Liabilities (Existing Loans)",
        "netWorth": "Net Worth (Assets - Liabilities)"
      },
      "bankDetails": {
        "title": "4. Bank Account Details",
        "bankNameBranch": "Bank Name & Branch",
        "accountNumber": "Account Number",
        "accountType": "Type of Account",
        "avgBalance": "Average Monthly Balance",
        "statementAttached": "Passbook/Bank Statement Attached (Yes/No)"
      },
      "loanRequirement": {
        "title": "5. Loan Requirement",
        "purpose": "Purpose of Loan",
        "amount": "Loan Amount Needed",
        "repaymentPeriod": "Preferred Repayment Period",
        "loanType": "Type of Loan"
      },
      "creditworthiness": {
        "title": "6. Creditworthiness & Supporting Documents",
        "creditScore": "Credit Score",
        "collateral": "Collateral Offered",
        "guarantor": "Guarantor Details"
      },
      "govSchemes": {
        "title": "7. Supporting Government Schemes",
        "eligibleSchemes": "Eligible Schemes & IDs"
      },
      "verification": {
        "title": "8. Signatures & Verification",
        "borrowerSignature": "Borrower's Signature/Thumb Impression",
        "communityVerification": "Local Panchayat/Community Leader Verification",
        "bankOfficerVerification": "Bank Officer Verification"
      }
    }
  },
  "compareLoans": {
    "title": "Compare & Calculate Loans",
    "loanTypeComparison": "Standard Loan Rate Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "action": "Action",
    "calculateEMI": "EMI Calculator & Amortization",
    "selectForEMI": "Select Rate",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate' to see the monthly payment and save for your report.",
    "calculateEMIButton": "Calculate & Save for Report",
    "emiDetails": "Repayment Summary",
    "loanRepaymentBreakdown": "Loan Repayment Breakdown",
    "principalAmount": "Principal Amount",
    "totalInterest": "Total Interest",
    "totalPayment": "Total Payment"
  },
  "viewApplications": {
    "noApplicationsTitle": "No Saved Applications",
    "noApplicationsDesc": "Submitted applications from the 'Detailed Application' form will appear here.",
    "noSimpleApplicationsDesc": "Submitted applications from the 'Apply for Loan' form will appear here.",
    "submittedOn": "Submitted",
    "purpose": "Purpose",
    "delete": "Delete",
    "saveSuccess": "Your application has been saved and can be viewed in the 'View Applications' tab.",
    "saveSuccessFirestore": "Your application has been saved to the database. You can see it on the dashboard and in 'View Applications'.",
    "saveSuccessSimple": "Your application has been saved and can be viewed in the 'View Applications' tab under 'Simple Applications'.",
    "submitAnother": "Submit Another Application",
    "clearAll": "Clear All Applications",
    "confirmClearAll": "Are you sure you want to delete all saved applications? This action cannot be undone.",
    "simpleApplications": "Simple Applications",
    "detailedApplications": "Detailed Applications",
    "errorTitle": "Error Loading Applications"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Loan Report",
    "generateTitle": "Generate Comprehensive Loan Report",
    "description_v2": "Generate a PDF report including summaries from the dashboard, applications, and your latest EMI calculation.",
    "downloadButton_v1": "Download Comprehensive Report",
    "loading": "Preparing Your Report...",
    "infoText": "This report aggregates data from your application submissions, EMI calculations, and live market data to provide a comprehensive financial overview."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "emiCalculator": {
    "title": "Advanced EMI Calculator",
    "calculatorTitle": "EMI Calculator",
    "calculatorDescription": "Enter your loan details to calculate your monthly payment and see a full breakdown.",
    "tenureInYears": "Loan Tenure (Years)",
    "emiOptionsTitle": "EMI Options for Different Tenures",
    "emiOptionsDescription": "How your EMI changes for a {{amount}} loan at {{rate}}% over different time periods.",
    "amortizationDescription": "A month-by-month breakdown of your principal and interest payments."
  },
  "pdf": {
    "months": "Months",
    "years": "Years",
    "report": {
      "mainTitle": "Loan Application Summary Report",
      "applicantInfo": {
        "name": "Name",
        "applicationId": "Application ID",
        "date": "Date",
        "language": "Language Used"
      },
      "status": "Status",
      "docsSubmitted": "Documents Submitted",
      "viewApplications": {
        "appId": "Application ID",
        "type": "Type",
        "amount": "Amount",
        "status": "Status",
        "date": "Date Submitted"
      },
      "aiRecommendation": {
        "title": "AI Recommendation",
        "text": "Based on your profile, a Personal Loan may suit short-term needs, while a Home Loan offers tax benefits for long-term assets."
      },
      "generatedBy": "Generated by LoanView System",
      "generatedOn": "Generated On",
      "reportFor": "Report For",
      "sampleData": "No Applicant Data Found",
      "noSimpleApplication": "No simple application data found.",
      "infoText": "This report aggregates data from your application submissions, EMI calculations, and live market data to provide a comprehensive financial overview.",
      "sectionTitles": {
        "personalDetails": "Applicant's Personal & Financial Profile",
        "dashboardSummary": "Market Summary",
        "emiComparison": "Loan Repayment Calculation",
        "applicationSummary": "Application Overview",
        "standardRates": "Standard Loan Interest Rates",
        "bankOfferings": "Live Bank Loan Offerings",
        "loanDetails": "Loan Details & Market Rates"
      }
    },
    "loanSummary": {
      "title": "Loan Calculation Summary",
      "subtitle": "Based on the last calculation performed in the app",
      "loanAmount": "Loan Amount",
      "interestRate": "Interest Rate",
      "tenure": "Tenure",
      "monthlyEMI": "Calculated Monthly EMI",
      "totalInterest": "Total Interest Payable",
      "totalPayment": "Total Repayable Amount",
      "principalAmount": "Principal Amount"
    },
    "paymentPlan": {
        "title": "Amortization Schedule",
        "month": "Month",
        "principal": "Principal",
        "interest": "Interest",
        "balance": "Remaining Balance"
    }
  },
  "currency": {
    "inr": "INR"
  },
  "applicationStatus": {
      "pending": "Pending",
      "approved": "Approved",
      "rejected": "Rejected"
  },
  "N/A": "N/A"
}
```
- src/locales/gu.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "ડેશબોર્ડ",
    "applyLoan": "લોન માટે અરજી કરો",
    "compareLoans": "લોનની સરખામણી કરો",
    "interestRates": "વ્યાજ દરો",
    "downloadReport": "રિપોર્ટ ડાઉનલોડ કરો"
  },
  "dashboard": {
    "title": "લોન ડેશબોર્ડ",
    "totalLoans": "કુલ લોન",
    "avgLoanSize": "સરેરાશ લોનનું કદ (INR)",
    "approvalRate": "મંજૂરી દર",
    "aiSuggestions": {
      "title": "AI-સંચાલિત સ્થાનિકીકરણ આંતરદૃષ્ટિ",
      "description": "લોન ડેટા માટે સાંસ્કૃતિક રીતે સંબંધિત વિઝ્યુલાઇઝેશન અને અર્થઘટન સૂચનો મેળવવા માટે લક્ષ્ય વસ્તીવિષયક દાખલ કરો.",
      "demographicLabel": "લક્ષ્ય વસ્તીવિષયક",
      "demographicPlaceholder": "દા.ત., શહેરી વિસ્તારમાં યુવાન વ્યાવસાયિકો",
      "getSuggestions": "સૂચનો મેળવો",
      "visualizationSuggestion": "વિઝ્યુલાઇઝેશન સૂચન",
      "interpretationSuggestion": "અર્થઘટન સૂચન",
      "noSuggestions": "એક વસ્તીવિષયક દાખલ કરો અને AI આંતરદૃષ્ટિ જોવા માટે 'સૂચનો મેળવો' પર ક્લિક કરો.",
      "loadingSuggestions": "સૂચનો લોડ થઈ રહ્યા છે...",
      "errorSuggestions": "સૂચનો મેળવી શકાયા નથી. કૃપા કરીને ફરી પ્રયાસ કરો."
    },
    "recentActivity": "તાજેતરની પ્રવૃત્તિ",
    "noRecentActivity": "પ્રદર્શિત કરવા માટે કોઈ તાજેતરની પ્રવૃત્તિ નથી.",
    "loanInterestRatesChart": {
      "title": "લોન વ્યાજ દરોની ઝાંખી",
      "description": "વિવિધ પ્રકારની લોન માટે વ્યાજ દરોની દ્રશ્ય સરખામણી."
    },
    "bankLoanRates": {
      "title": "બેંક લોન ઓફરિંગ્સ",
      "description": "વિવિધ બેંકોમાંથી વિવિધ લોન માટે વ્યાજ દરોની સરખામણી કરો.",
      "bankName": "બેંકનું નામ",
      "loanType": "લોનનો પ્રકાર",
      "interestRate": "વ્યાજ દર (%)",
      "filters": {
        "searchPlaceholder": "બેંક અથવા લોનના પ્રકાર દ્વારા શોધો...",
        "selectBank": "બેંક પસંદ કરો",
        "allBanks": "બધી બેંકો",
        "selectLoanType": "લોનનો પ્રકાર પસંદ કરો",
        "allLoanTypes": "બધા લોનના પ્રકાર",
        "interestRateRange": "વ્યાજ દરની શ્રેણી",
        "minRate": "ન્યૂનતમ દર",
        "maxRate": "મહત્તમ દર",
        "selectBankCategory": "બેંક શ્રેણી પસંદ કરો",
        "allBankCategories": "બધી શ્રેણીઓ",
        "publicSector": "જાહેર ક્ષેત્ર",
        "privateSector": "ખાનગી ક્ષેત્ર",
        "smallFinanceBank": "નાની ફાયનાન્સ બેંક",
        "paymentBank": "પેમેન્ટ બેંક",
        "nbfc": "NBFC",
        "foreignBank": "વિદેશી બેંક"
      },
      "downloadCsv": "CSV ડાઉનલોડ કરો",
      "tooltip": {
        "tenure": "મુદત: {{min}} - {{max}} મહિના",
        "maxAmount": "મહત્તમ રકમ: {{amount}}",
        "processingFee": "પ્રોસેસિંગ ફી: {{fee}}",
        "rateType": "દરનો પ્રકાર: {{type}}"
      },
      "noResults": "તમારા વર્તમાન ફિલ્ટર્સ સાથે કોઈ લોન ઉત્પાદનો મેળ ખાતા નથી."
    },
    "themeToggle": {
      "light": "લાઇટ મોડ પર સ્વિચ કરો",
      "dark": "ડાર્ક મોડ પર સ્વિચ કરો",
      "toggle": "થીમ ટૉગલ કરો"
    },
    "keyRateStatistics": {
      "title": "મુખ્ય દર આંકડા",
      "description": "વર્તમાન ફિલ્ટર્સ પર આધારિત વ્યાજ દરોનો સારાંશ.",
      "overallAvgRate": "એકંદરે સરેરાશ દર",
      "overallMinRate": "એકંદરે ન્યૂનતમ દર",
      "overallMaxRate": "એકંદરે મહત્તમ દર",
      "lowestAvgRateLoanType": "સૌથી વધુ સ્પર્ધાત્મક લોન પ્રકાર",
      "highestAvgRateLoanType": "સૌથી મોંઘો લોન પ્રકાર",
      "avgRateSuffix": "સરેરાશ દર",
      "noData": "આંકડા માટે પૂરતો ડેટા નથી."
    },
    "bankRatesComparisonChart": {
      "title": "પસંદ કરેલ લોન પ્રકાર માટે બેંક દરોની સરખામણી",
      "description": "વિવિધ બેંકો વચ્ચે વ્યાજ દરો કેવી રીતે સરખાવવામાં આવે છે તે જોવા માટે લોનનો પ્રકાર પસંદ કરો.",
      "selectLoanTypePlaceholder": "સરખામણી કરવા માટે લોનનો પ્રકાર પસંદ કરો",
      "noData": "પસંદ કરેલ લોન પ્રકાર અને ફિલ્ટર્સ માટે કોઈ ડેટા ઉપલબ્ધ નથી.",
      "yAxisLabel": "વ્યાજ દર (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "હોમ લોન",
      "description": "સ્પર્ધાત્મક દરે તમારા સપનાનું ઘર ફાઇનાન્સ કરો.",
      "processingFee": "લોનની રકમના 1% સુધી"
    },
    "personal": {
      "name": "પર્સનલ લોન",
      "description": "તમારી વ્યક્તિગત જરૂરિયાતો માટે લવચીક લોન.",
      "processingFee": "લોનની રકમના 1-2%"
    },
    "education": {
      "name": "એજ્યુકેશન લોન",
      "description": "અમારા શિક્ષણ ધિરાણ સાથે તમારા ભવિષ્યમાં રોકાણ કરો.",
      "processingFee": "સામાન્ય રીતે 0.5-1%"
    },
    "vehicle": {
      "name": "વાહન લોન",
      "description": "અમારી આકર્ષક વાહન લોન સાથે રસ્તા પર ઉતરો.",
      "processingFee": "લોનની રકમના 1.5% સુધી"
    },
    "business": {
      "name": "બિઝનેસ લોન",
      "description": "અમારી અનુરૂપ લોન વડે તમારા વ્યવસાય વૃદ્ધિને વેગ આપો.",
      "processingFee": "લોનની રકમના 1-2.5%, શરતોને આધીન"
    },
    "gold": {
      "name": "ગોલ્ડ લોન",
      "description": "તાત્કાલિક નાણાકીય જરૂરિયાતો માટે તમારી સોનાની સંપત્તિનો લાભ લો.",
      "processingFee": "લોનની રકમના 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "સ્થિર",
      "floating": "ફ્લોટિંગ"
    }
  },
  "loanApplication": {
    "title": "લોન અરજી",
    "steps": {
      "personalDetails": "વ્યક્તિગત વિગતો",
      "incomeDetails": "આવકની વિગતો",
      "documentUpload": "દસ્તાવેજ અપલોડ",
      "reviewSubmit": "સમીક્ષા અને સબમિટ કરો"
    },
    "next": "આગળ",
    "previous": "પાછલું",
    "submit": "અરજી સબમિટ કરો",
    "selectLoanType": "લોનનો પ્રકાર પસંદ કરો",
    "selectLoanTypePlaceholder": "લોનનો પ્રકાર પસંદ કરો...",
    "personalDetailsForm": {
      "fullName": "પૂરું નામ",
      "fullNamePlaceholder": "તમારું પૂરું નામ દાખલ કરો",
      "email": "ઈમેલ સરનામું",
      "emailPlaceholder": "તમારું ઈમેલ દાખલ કરો",
      "phone": "ફોન નંબર",
      "phonePlaceholder": "તમારો ફોન નંબર દાખલ કરો"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "માસિક આવક (INR)",
      "monthlyIncomePlaceholderINR": "દા.ત., 50000",
      "employmentStatus": "રોજગારની સ્થિતિ",
      "employmentStatusPlaceholder": "રોજગારની સ્થિતિ પસંદ કરો",
      "employed": "નોકરીયાત",
      "selfEmployed": "સ્વ-રોજગાર",
      "unemployed": "બેરોજગાર"
    },
    "documentUploadForm": {
      "idProof": "ઓળખનો પુરાવો",
      "addressProof": "સરનામાનો પુરાવો",
      "uploadHint": "અપલોડ કરવા માટે આ વિસ્તારમાં ફાઇલ પર ક્લિક કરો અથવા ખેંચો",
      "notUploaded": "અપલોડ કરેલ નથી"
    },
    "reviewSubmitForm": {
      "reviewDetails": "સબમિટ કરતા પહેલા કૃપા કરીને તમારી અરજીની વિગતોની સમીક્ષા કરો.",
      "submitting": "સબમિટ કરી રહ્યાં છીએ...",
      "loading": "વિગતો લોડ કરી રહ્યાં છીએ..."
    },
    "applicationSubmitted": "અરજી સબમિટ થઈ!",
    "applicationSubmittedDesc": "તમારી લોન અરજી સફળતાપૂર્વક સબમિટ કરવામાં આવી છે. અમે ટૂંક સમયમાં તમારો સંપર્ક કરીશું."
  },
  "compareLoans": {
    "title": "લોન વિકલ્પોની સરખામણી કરો",
    "loanTypeComparison": "લોનના પ્રકારની સરખામણી",
    "loanType": "લોનનો પ્રકાર",
    "interestRate": "વ્યાજ દર",
    "maxTenure": "મહત્તમ મુદત (મહિના)",
    "maxAmount": "મહત્તમ રકમ (INR)",
    "calculateEMI": "EMI ગણતરી કરો",
    "selectForEMI": "EMI ગણતરી માટે પસંદ કરો",
    "loanAmount": "લોનની રકમ",
    "loanTenure": "લોનની મુદત (મહિના)",
    "monthlyEMI": "માસિક EMI: {{emi}}",
    "enterAllDetails": "કૃપા કરીને લોનની રકમ, મુદત દાખલ કરો અને વ્યાજ દર પસંદ/દાખલ કરો.",
    "clickToCalculateEMI": "માસિક ચુકવણી જોવા માટે 'EMI ગણતરી કરો' પર ક્લિક કરો.",
    "usingSelectedRate": "પસંદ કરેલ લોન પ્રકાર દરનો ઉપયોગ કરીને: {{rate}}%",
    "selectOrEnterRate": "ઉપરના કોષ્ટકમાંથી લોનનો પ્રકાર પસંદ કરો અથવા જાતે વ્યાજ દર દાખલ કરો.",
    "calculateEMIButton": "EMI ગણતરી કરો",
    "emiDetails": "EMI વિગતો",
    "loanRepaymentBreakdown": "લોન ચુકવણીનું વિભાજન",
    "principalAmount": "મૂળ રકમ",
    "totalInterest": "કુલ વ્યાજ",
    "totalPayment": "કુલ ચુકવણી"
  },
  "interestRatesPage": {
    "title": "વર્તમાન વ્યાજ દરો",
    "loanCategory": "લોન શ્રેણી",
    "rate": "વ્યાજ દર (વાર્ષિક)",
    "updatedOn": "{{date}} ના રોજ દરો અપડેટ થયા"
  },
  "reportPage": {
    "title": "ડેશબોર્ડ રિપોર્ટ ડાઉનલોડ કરો",
    "generateTitle": "PDF સારાંશ બનાવો",
    "description": "વર્તમાન લોન ડેશબોર્ડ ડેટાનો PDF સારાંશ બનાવવા અને ડાઉનલોડ કરવા માટે નીચેના બટન પર ક્લિક કરો.",
    "infoText": "PDF માં મુખ્ય મેટ્રિક્સ, લોન પ્રકારના વ્યાજ દરો અને બેંક-વિશિષ્ટ લોન ઓફરિંગ્સ શામેલ હશે.",
    "downloadButton": "PDF બનાવો અને ડાઉનલોડ કરો",
    "imageAlt": "નાણાકીય અહેવાલનું શૈલીયુક્ત પ્રતિનિધિત્વ",
    "imageCaption": "તમારો વ્યાપક લોન ડેટા, સારાંશિત."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. સર્વાધિકાર સુરક્ષિત."
  },
  "formValidation": {
    "required": "આ ક્ષેત્ર જરૂરી છે.",
    "invalidEmail": "અમાન્ય ઈમેલ સરનામું.",
    "positiveNumber": "ધન સંખ્યા હોવી જોઈએ."
  },
  "pdf": {
    "summary": "સારાંશ",
    "dashboardMetrics": "ડેશબોર્ડ મેટ્રિક્સ"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/hi.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "डैशबोर्ड",
    "applyLoan": "ऋण के लिए आवेदन करें",
    "compareLoans": "ऋणों की तुलना करें",
    "interestRates": "ब्याज दरें",
    "downloadReport": "रिपोर्ट डाउनलोड करें"
  },
  "dashboard": {
    "title": "ऋण डैशबोर्ड",
    "totalLoans": "कुल ऋण",
    "avgLoanSize": "औसत ऋण आकार (INR)",
    "approvalRate": "स्वीकृति दर",
    "aiSuggestions": {
      "title": "एआई-संचालित स्थानीयकरण अंतर्दृष्टि",
      "description": "ऋण डेटा के लिए सांस्कृतिक रूप से प्रासंगिक विज़ुअलाइज़ेशन और व्याख्या सुझाव प्राप्त करने के लिए एक लक्ष्य जनसांख्यिकी दर्ज करें।",
      "demographicLabel": "लक्ष्य जनसांख्यिकी",
      "demographicPlaceholder": "जैसे, शहरी क्षेत्र में युवा पेशेवर",
      "getSuggestions": "सुझाव प्राप्त करें",
      "visualizationSuggestion": "विज़ुअलाइज़ेशन सुझाव",
      "interpretationSuggestion": "व्याख्या सुझाव",
      "noSuggestions": "एक जनसांख्यिकी दर्ज करें और एआई अंतर्दृष्टि देखने के लिए 'सुझाव प्राप्त करें' पर क्लिक करें।",
      "loadingSuggestions": "सुझाव लोड हो रहे हैं...",
      "errorSuggestions": "सुझाव प्राप्त नहीं किए जा सके। कृपया पुनः प्रयास करें।"
    },
    "recentActivity": "हाल की गतिविधि",
    "noRecentActivity": "प्रदर्शित करने के लिए कोई हाल की गतिविधि नहीं है।",
    "loanInterestRatesChart": {
      "title": "ऋण ब्याज दरों का अवलोकन",
      "description": "विभिन्न प्रकार के ऋणों के लिए ब्याज दरों की एक दृश्य तुलना।"
    },
    "bankLoanRates": {
      "title": "बैंक ऋण प्रस्ताव",
      "description": "विभिन्न बैंकों से विभिन्न ऋणों के लिए ब्याज दरों की तुलना करें।",
      "bankName": "बैंक का नाम",
      "loanType": "ऋण का प्रकार",
      "interestRate": "ब्याज दर (%)",
      "filters": {
        "searchPlaceholder": "बैंक या ऋण प्रकार से खोजें...",
        "selectBank": "बैंक चुनें",
        "allBanks": "सभी बैंक",
        "selectLoanType": "ऋण का प्रकार चुनें",
        "allLoanTypes": "सभी ऋण प्रकार",
        "interestRateRange": "ब्याज दर सीमा",
        "minRate": "न्यूनतम दर",
        "maxRate": "अधिकतम दर",
        "selectBankCategory": "बैंक श्रेणी चुनें",
        "allBankCategories": "सभी श्रेणियाँ",
        "publicSector": "सार्वजनिक क्षेत्र",
        "privateSector": "निजी क्षेत्र",
        "smallFinanceBank": "लघु वित्त बैंक",
        "paymentBank": "भुगतान बैंक",
        "nbfc": "एनबीएफसी",
        "foreignBank": "विदेशी बैंक"
      },
      "downloadCsv": "CSV डाउनलोड करें",
      "tooltip": {
        "tenure": "अवधि: {{min}} - {{max}} महीने",
        "maxAmount": "अधिकतम राशि: {{amount}}",
        "processingFee": "प्रसंस्करण शुल्क: {{fee}}",
        "rateType": "दर प्रकार: {{type}}"
      },
      "noResults": "आपके वर्तमान फ़िल्टर से कोई ऋण उत्पाद मेल नहीं खाता।"
    },
    "themeToggle": {
      "light": "लाइट मोड में बदलें",
      "dark": "डार्क मोड में बदलें",
      "toggle": "थीम बदलें"
    },
    "keyRateStatistics": {
      "title": "मुख्य दर सांख्यिकी",
      "description": "वर्तमान फ़िल्टर के आधार पर ब्याज दरों का सारांश।",
      "overallAvgRate": "समग्र औसत दर",
      "overallMinRate": "समग्र न्यूनतम दर",
      "overallMaxRate": "समग्र अधिकतम दर",
      "lowestAvgRateLoanType": "सबसे प्रतिस्पर्धी ऋण प्रकार",
      "highestAvgRateLoanType": "सबसे महंगा ऋण प्रकार",
      "avgRateSuffix": "औसत दर",
      "noData": "सांख्यिकी के लिए पर्याप्त डेटा नहीं।"
    },
    "bankRatesComparisonChart": {
      "title": "चयनित ऋण प्रकार के लिए बैंक दरों की तुलना",
      "description": "विभिन्न बैंकों के बीच ब्याज दरें कैसे तुलना करती हैं, यह देखने के लिए एक ऋण प्रकार चुनें।",
      "selectLoanTypePlaceholder": "तुलना करने के लिए एक ऋण प्रकार चुनें",
      "noData": "चयनित ऋण प्रकार और फ़िल्टर के लिए कोई डेटा उपलब्ध नहीं है।",
      "yAxisLabel": "ब्याज दर (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "गृह ऋण",
      "description": "प्रतिस्पर्धी दरों पर अपने सपनों का घर वित्तपोषित करें।",
      "processingFee": "ऋण राशि का 1% तक"
    },
    "personal": {
      "name": "व्यक्तिगत ऋण",
      "description": "आपकी व्यक्तिगत जरूरतों के लिए लचीले ऋण।",
      "processingFee": "ऋण राशि का 1-2%"
    },
    "education": {
      "name": "शिक्षा ऋण",
      "description": "हमारे शिक्षा वित्तपोषण के साथ अपने भविष्य में निवेश करें।",
      "processingFee": "आमतौर पर 0.5-1%"
    },
    "vehicle": {
      "name": "वाहन ऋण",
      "description": "हमारे आकर्षक वाहन ऋणों के साथ सड़क पर उतरें।",
      "processingFee": "ऋण राशि का 1.5% तक"
    },
    "business": {
      "name": "व्यापार ऋण",
      "description": "हमारे अनुरूप ऋणों के साथ अपने व्यवसाय के विकास को बढ़ावा दें।",
      "processingFee": "ऋण राशि का 1-2.5%, शर्तों के अधीन"
    },
    "gold": {
      "name": "स्वर्ण ऋण",
      "description": "तत्काल वित्तीय जरूरतों के लिए अपनी स्वर्ण संपत्ति का लाभ उठाएं।",
      "processingFee": "ऋण राशि का 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "निश्चित",
      "floating": "अस्थिर"
    }
  },
  "loanApplication": {
    "title": "ऋण आवेदन",
    "steps": {
      "personalDetails": "व्यक्तिगत विवरण",
      "incomeDetails": "आय विवरण",
      "documentUpload": "दस्तावेज़ अपलोड",
      "reviewSubmit": "समीक्षा करें और जमा करें"
    },
    "next": "अगला",
    "previous": "पिछला",
    "submit": "आवेदन जमा करें",
    "selectLoanType": "ऋण का प्रकार चुनें",
    "selectLoanTypePlaceholder": "एक ऋण प्रकार चुनें...",
    "personalDetailsForm": {
      "fullName": "पूरा नाम",
      "fullNamePlaceholder": "अपना पूरा नाम दर्ज करें",
      "email": "ईमेल पता",
      "emailPlaceholder": "अपना ईमेल दर्ज करें",
      "phone": "फ़ोन नंबर",
      "phonePlaceholder": "अपना फ़ोन नंबर दर्ज करें"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "मासिक आय (INR)",
      "monthlyIncomePlaceholderINR": "जैसे, 50000",
      "employmentStatus": "रोजगार की स्थिति",
      "employmentStatusPlaceholder": "रोजगार की स्थिति चुनें",
      "employed": "कार्यरत",
      "selfEmployed": "स्वरोज़गार",
      "unemployed": "बेरोजगार"
    },
    "documentUploadForm": {
      "idProof": "पहचान प्रमाण",
      "addressProof": "पता प्रमाण",
      "uploadHint": "अपलोड करने के लिए फ़ाइल पर क्लिक करें या खींचें",
      "notUploaded": "अपलोड नहीं किया गया"
    },
    "reviewSubmitForm": {
      "reviewDetails": "कृपया जमा करने से पहले अपने आवेदन विवरण की समीक्षा करें।",
      "submitting": "जमा किया जा रहा है...",
      "loading": "विवरण लोड हो रहे हैं..."
    },
    "applicationSubmitted": "आवेदन जमा हो गया!",
    "applicationSubmittedDesc": "आपका ऋण आवेदन सफलतापूर्वक जमा कर दिया गया है। हम जल्द ही आपसे संपर्क करेंगे।"
  },
  "compareLoans": {
    "title": "ऋण विकल्पों की तुलना करें",
    "loanTypeComparison": "ऋण प्रकार की तुलना",
    "loanType": "ऋण का प्रकार",
    "interestRate": "ब्याज दर",
    "maxTenure": "अधिकतम अवधि (महीने)",
    "maxAmount": "अधिकतम राशि (INR)",
    "calculateEMI": "EMI की गणना करें",
    "selectForEMI": "EMI गणना के लिए चुनें",
    "loanAmount": "ऋण राशि",
    "loanTenure": "ऋण अवधि (महीने)",
    "monthlyEMI": "मासिक EMI: {{emi}}",
    "enterAllDetails": "कृपया ऋण राशि, अवधि दर्ज करें, और ब्याज दर चुनें/दर्ज करें।",
    "clickToCalculateEMI": "मासिक भुगतान देखने के लिए 'EMI की गणना करें' पर क्लिक करें।",
    "usingSelectedRate": "चयनित ऋण प्रकार दर का उपयोग करते हुए: {{rate}}%",
    "selectOrEnterRate": "उपरोक्त तालिका से एक ऋण प्रकार चुनें या मैन्युअल रूप से ब्याज दर दर्ज करें।",
    "calculateEMIButton": "EMI की गणना करें",
    "emiDetails": "ईएमआई विवरण",
    "loanRepaymentBreakdown": "ऋण चुकौती का विवरण",
    "principalAmount": "मूल राशि",
    "totalInterest": "कुल ब्याज",
    "totalPayment": "कुल भुगतान"
  },
  "interestRatesPage": {
    "title": "वर्तमान ब्याज दरें",
    "loanCategory": "ऋण श्रेणी",
    "rate": "ब्याज दर (वार्षिक)",
    "updatedOn": "{{date}} को दरें अपडेट की गईं"
  },
  "reportPage": {
    "title": "डैशबोर्ड रिपोर्ट डाउनलोड करें",
    "generateTitle": "PDF सारांश उत्पन्न करें",
    "description": "वर्तमान ऋण डैशबोर्ड डेटा का PDF सारांश उत्पन्न करने और डाउनलोड करने के लिए नीचे दिए गए बटन पर क्लिक करें।",
    "infoText": "PDF में मुख्य मैट्रिक्स, ऋण प्रकार की ब्याज दरें और बैंक-विशिष्ट ऋण प्रस्ताव शामिल होंगे।",
    "downloadButton": "PDF उत्पन्न करें और डाउनलोड करें",
    "imageAlt": "एक वित्तीय रिपोर्ट का शैलीगत प्रतिनिधित्व",
    "imageCaption": "आपका व्यापक ऋण डेटा, सारांशित।"
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. सर्वाधिकार सुरक्षित।"
  },
  "formValidation": {
    "required": "यह फ़ील्ड आवश्यक है।",
    "invalidEmail": "अमान्य ईमेल पता।",
    "positiveNumber": "एक सकारात्मक संख्या होनी चाहिए।"
  },
  "pdf": {
    "summary": "सारांश",
    "dashboardMetrics": "डैशबोर्ड मैट्रिक्स"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/kn.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "applyLoan": "ಸಾಲಕ್ಕಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    "compareLoans": "ಸಾಲಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ",
    "interestRates": "ಬಡ್ಡಿ ದರಗಳು",
    "downloadReport": "ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ"
  },
  "dashboard": {
    "title": "ಸಾಲ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "totalLoans": "ಒಟ್ಟು ಸಾಲಗಳು",
    "avgLoanSize": "ಸರಾಸರಿ ಸಾಲದ ಗಾತ್ರ (INR)",
    "approvalRate": "ಅನುಮೋದನೆ ದರ",
    "aiSuggestions": {
      "title": "AI-ಚಾಲಿತ ಸ್ಥಳೀಕರಣ ಒಳನೋಟಗಳು",
      "description": "ಸಾಲದ ಡೇಟಾಗೆ ಸಾಂಸ್ಕೃತಿಕವಾಗಿ ಸಂಬಂಧಿತ ದೃಶ್ಯೀಕರಣ ಮತ್ತು ವ್ಯಾಖ್ಯಾನ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ಗುರಿ ಜನಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      "demographicLabel": "ಗುರಿ ಜನಸಂಖ್ಯೆ",
      "demographicPlaceholder": "ಉದಾ., ನಗರ ಪ್ರದೇಶದ ಯುವ ವೃತ್ತಿಪರರು",
      "getSuggestions": "ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ",
      "visualizationSuggestion": "ದೃಶ್ಯೀಕರಣ ಸಲಹೆ",
      "interpretationSuggestion": "ವ್ಯಾಖ್ಯಾನ ಸಲಹೆ",
      "noSuggestions": "ಒಂದು ಜನಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ ಮತ್ತು AI ಒಳನೋಟಗಳನ್ನು ನೋಡಲು 'ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
      "loadingSuggestions": "ಸಲಹೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      "errorSuggestions": "ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
    },
    "recentActivity": "ಇತ್ತೀಚಿನ ಚಟುಟಿಕೆ",
    "noRecentActivity": "ಪ್ರದರ್ಶಿಸಲು ಯಾವುದೇ ಇತ್ತೀಚಿನ ಚಟುಟಿಕೆ ಇಲ್ಲ.",
    "loanInterestRatesChart": {
      "title": "ಸಾಲದ ಬಡ್ಡಿ ದರಗಳ ಅವಲೋಕನ",
      "description": "ವಿವಿಧ ರೀತಿಯ ಸಾಲಗಳಿಗೆ ಬಡ್ಡಿ ದರಗಳ ದೃಶ್ಯ ಹೋಲಿಕೆ."
    },
    "bankLoanRates": {
      "title": "ಬ್ಯಾಂಕ್ ಸಾಲ ಕೊಡುಗೆಗಳು",
      "description": "ವಿವಿಧ ಬ್ಯಾಂಕುಗಳಿಂದ ವಿವಿಧ ಸಾಲಗಳಿಗೆ ಬಡ್ಡಿ ದರಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ.",
      "bankName": "ಬ್ಯಾಂಕಿನ ಹೆಸರು",
      "loanType": "ಸಾಲದ ಪ್ರಕಾರ",
      "interestRate": "ಬಡ್ಡಿ ದರ (%)",
      "filters": {
        "searchPlaceholder": "ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಾಲದ ಪ್ರಕಾರದಿಂದ ಹುಡುಕಿ...",
        "selectBank": "ಬ್ಯಾಂಕ್ ಆಯ್ಕೆಮಾಡಿ",
        "allBanks": "ಎಲ್ಲಾ ಬ್ಯಾಂಕುಗಳು",
        "selectLoanType": "ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        "allLoanTypes": "ಎಲ್ಲಾ ಸಾಲದ ಪ್ರಕಾರಗಳು",
        "interestRateRange": "ಬಡ್ಡಿ ದರ ಶ್ರೇಣಿ",
        "minRate": "ಕನಿಷ್ಠ ದರ",
        "maxRate": "ಗರಿಷ್ಠ ದರ",
        "selectBankCategory": "ಬ್ಯಾಂಕ್ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        "allBankCategories": "ಎಲ್ಲಾ ವರ್ಗಗಳು",
        "publicSector": "ಸಾರ್ವಜನಿಕ ವಲಯ",
        "privateSector": "ಖಾಸಗಿ ವಲಯ",
        "smallFinanceBank": "ಸಣ್ಣ ಹಣಕಾಸು ಬ್ಯಾಂಕ್",
        "paymentBank": "ಪಾವತಿ ಬ್ಯಾಂಕ್",
        "nbfc": "NBFC",
        "foreignBank": "ವಿದೇಶಿ ಬ್ಯಾಂಕ್"
      },
      "downloadCsv": "CSV ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      "tooltip": {
        "tenure": "ಅವಧಿ: {{min}} - {{max}} ತಿಂಗಳುಗಳು",
        "maxAmount": "ಗರಿಷ್ಠ ಮೊತ್ತ: {{amount}}",
        "processingFee": "ಸಂಸ್ಕರಣಾ ಶುಲ್ಕ: {{fee}}",
        "rateType": "ದರ ಪ್ರಕಾರ: {{type}}"
      },
       "noResults": "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ಸಾಲ ಉತ್ಪನ್ನಗಳು ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ."
    },
    "themeToggle": {
      "light": "ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ",
      "dark": "ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ",
      "toggle": "ಥೀಮ್ ಬದಲಿಸಿ"
    },
    "keyRateStatistics": {
      "title": "ಪ್ರಮುಖ ದರ ಅಂಕಿಅಂಶಗಳು",
      "description": "ಪ್ರಸ್ತುತ ಫಿಲ್ಟರ್‌ಗಳ ಆಧಾರದ ಮೇಲೆ ಬಡ್ಡಿ ದರಗಳ ಸಾರಾಂಶ.",
      "overallAvgRate": "ಒಟ್ಟಾರೆ ಸರಾಸರಿ ದರ",
      "overallMinRate": "ಒಟ್ಟಾರೆ ಕನಿಷ್ಠ ದರ",
      "overallMaxRate": "ಒಟ್ಟಾರೆ ಗರಿಷ್ಠ ದರ",
      "lowestAvgRateLoanType": "ಅತ್ಯಂತ ಸ್ಪರ್ಧಾತ್ಮಕ ಸಾಲದ ಪ್ರಕಾರ",
      "highestAvgRateLoanType": "ಅತ್ಯಂತ ದುಬಾರಿ ಸಾಲದ ಪ್ರಕಾರ",
      "avgRateSuffix": "ಸರಾಸರಿ ದರ",
      "noData": "ಅಂಕಿಅಂಶಗಳಿಗೆ ಸಾಕಷ್ಟು ಡೇಟಾ ಇಲ್ಲ."
    },
    "bankRatesComparisonChart": {
      "title": "ಆಯ್ದ ಸಾಲದ ಪ್ರಕಾರಕ್ಕಾಗಿ ಬ್ಯಾಂಕ್ ದರಗಳ ಹೋಲಿಕೆ",
      "description": "ವಿವಿಧ ಬ್ಯಾಂಕುಗಳ ನಡುವೆ ಬಡ್ಡಿ ದರಗಳು ಹೇಗೆ ಹೋಲಿಕೆಯಾಗುತ್ತವೆ ಎಂಬುದನ್ನು ನೋಡಲು ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "selectLoanTypePlaceholder": "ಹೋಲಿಸಲು ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      "noData": "ಆಯ್ದ ಸಾಲದ ಪ್ರಕಾರ ಮತ್ತು ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ.",
      "yAxisLabel": "ಬಡ್ಡಿ ದರ (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "ಗೃಹ ಸಾಲ",
      "description": "ಸ್ಪರ್ಧಾತ್ಮಕ ದರಗಳಲ್ಲಿ ನಿಮ್ಮ ಕನಸಿನ ಮನೆಗೆ ಹಣಕಾಸು ಒದಗಿಸಿ.",
      "processingFee": "ಸಾಲದ ಮೊತ್ತದ 1% ವರೆಗೆ"
    },
    "personal": {
      "name": "ವೈಯಕ್ತಿಕ ಸಾಲ",
      "description": "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅಗತ್ಯಗಳಿಗಾಗಿ ಹೊಂದಿಕೊಳ್ಳುವ ಸಾಲಗಳು.",
      "processingFee": "ಸಾಲದ ಮೊತ್ತದ 1-2%"
    },
    "education": {
      "name": "ಶಿಕ್ಷಣ ಸಾಲ",
      "description": "ನಮ್ಮ ಶಿಕ್ಷಣ ಹಣಕಾಸಿನೊಂದಿಗೆ ನಿಮ್ಮ ಭವಿಷ್ಯದಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡಿ.",
      "processingFee": "ಸಾಮಾನ್ಯವಾಗಿ 0.5-1%"
    },
    "vehicle": {
      "name": "ವಾಹನ ಸಾಲ",
      "description": "ನಮ್ಮ ಆಕರ್ಷಕ ವಾಹನ ಸಾಲಗಳೊಂದಿಗೆ ರಸ್ತೆಗೆ ಇಳಿಯಿರಿ.",
      "processingFee": "ಸಾಲದ ಮೊತ್ತದ 1.5% ವರೆಗೆ"
    },
    "business": {
      "name": "ವ್ಯಾಪಾರ ಸಾಲ",
      "description": "ನಮ್ಮ ಸೂಕ್ತ ಸಾಲಗಳೊಂದಿಗೆ ನಿಮ್ಮ ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆಗೆ ಉತ್ತೇಜನ ನೀಡಿ.",
      "processingFee": "ಸಾಲದ ಮೊತ್ತದ 1-2.5%, ಷರತ್ತುಗಳಿಗೆ ಒಳಪಟ್ಟು"
    },
    "gold": {
      "name": "ಚಿನ್ನದ ಸಾಲ",
      "description": "ತಕ್ಷಣದ ಹಣಕಾಸಿನ ಅಗತ್ಯಗಳಿಗಾಗಿ ನಿಮ್ಮ ಚಿನ್ನದ ಆಸ್ತಿಗಳನ್ನು ಸದುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳಿ.",
      "processingFee": "ಸಾಲದ ಮೊತ್ತದ 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "ಸ್ಥಿರ",
      "floating": "ಚರ"
    }
  },
  "loanApplication": {
    "title": "ಸಾಲ ಅರ್ಜಿ",
    "steps": {
      "personalDetails": "ವೈಯಕ್ತಿಕ ವಿವರಗಳು",
      "incomeDetails": "ಆದಾಯದ ವಿವರಗಳು",
      "documentUpload": "ಡಾಕ್ಯುಮೆಂಟ್ ಅಪ್‌ಲೋಡ್",
      "reviewSubmit": "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸಲ್ಲಿಸಿ"
    },
    "next": "ಮುಂದೆ",
    "previous": "ಹಿಂದಿನದು",
    "submit": "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    "selectLoanType": "ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "selectLoanTypePlaceholder": "ಒಂದು ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ...",
    "personalDetailsForm": {
      "fullName": "ಪೂರ್ಣ ಹೆಸರು",
      "fullNamePlaceholder": "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      "email": "ಇಮೇಲ್ ವಿಳಾಸ",
      "emailPlaceholder": "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
      "phone": "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
      "phonePlaceholder": "ನಿಮ್ಮ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "ಮಾಸಿಕ ಆದಾಯ (INR)",
      "monthlyIncomePlaceholderINR": "ಉದಾ., 50000",
      "employmentStatus": "ಉದ್ಯೋಗ ಸ್ಥಿತಿ",
      "employmentStatusPlaceholder": "ಉದ್ಯೋಗ ಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      "employed": "ಉದ್ಯೋಗಿ",
      "selfEmployed": "ಸ್ವಯಂ ಉದ್ಯೋಗಿ",
      "unemployed": "ನಿರುದ್ಯೋಗಿ"
    },
    "documentUploadForm": {
      "idProof": "ಗುರುತಿನ ಪುರಾವೆ",
      "addressProof": "ವಿಳಾಸ ಪುರಾವೆ",
      "uploadHint": "ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಈ ಪ್ರದೇಶಕ್ಕೆ ಫೈಲ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಎಳೆಯಿರಿ",
      "notUploaded": "ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿಲ್ಲ"
    },
    "reviewSubmitForm": {
      "reviewDetails": "ಸಲ್ಲಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅರ್ಜಿಯ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      "submitting": "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...",
      "loading": "ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..."
    },
    "applicationSubmitted": "ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
    "applicationSubmittedDesc": "ನಿಮ್ಮ ಸಾಲದ ಅರ್ಜಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ."
  },
  "compareLoans": {
    "title": "ಸಾಲದ ಆಯ್ಕೆಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ",
    "loanTypeComparison": "ಸಾಲದ ಪ್ರಕಾರದ ಹೋಲಿಕೆ",
    "loanType": "ಸಾಲದ ಪ್ರಕಾರ",
    "interestRate": "ಬಡ್ಡಿ ದರ",
    "maxTenure": "ಗರಿಷ್ಠ ಅವಧಿ (ತಿಂಗಳುಗಳು)",
    "maxAmount": "ಗರಿಷ್ಠ ಮೊತ್ತ (INR)",
    "calculateEMI": "EMI ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ",
    "selectForEMI": "EMI ಲೆಕ್ಕಾಚಾರಕ್ಕಾಗಿ ಆಯ್ಕೆಮಾಡಿ",
    "loanAmount": "ಸಾಲದ ಮೊತ್ತ",
    "loanTenure": "ಸಾಲದ ಅವಧಿ (ತಿಂಗಳುಗಳು)",
    "monthlyEMI": "ಮಾಸಿಕ EMI: {{emi}}",
    "enterAllDetails": "ದಯವಿಟ್ಟು ಸಾಲದ ಮೊತ್ತ, ಅವಧಿಯನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಬಡ್ಡಿ ದರವನ್ನು ಆಯ್ಕೆಮಾಡಿ/ನಮೂದಿಸಿ.",
    "clickToCalculateEMI": "ಮಾಸಿಕ ಪಾವತಿಯನ್ನು ನೋಡಲು 'EMI ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
    "usingSelectedRate": "ಆಯ್ದ ಸಾಲದ ಪ್ರಕಾರದ ದರವನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ: {{rate}}%",
    "selectOrEnterRate": "ಮೇಲಿನ ಕೋಷ್ಟಕದಿಂದ ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಕೈಯಾರೆ ಬಡ್ಡಿ ದರವನ್ನು ನಮೂದಿಸಿ.",
    "calculateEMIButton": "EMI ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ",
    "emiDetails": "ಇಎಂಐ ವಿವರಗಳು",
    "loanRepaymentBreakdown": "ಸಾಲ ಮರುಪಾವತಿ ವಿಭಜನೆ",
    "principalAmount": "ಅಸಲು ಮೊತ್ತ",
    "totalInterest": "ಒಟ್ಟು ಬಡ್ಡಿ",
    "totalPayment": "ಒಟ್ಟು ಪಾವತಿ"
  },
  "interestRatesPage": {
    "title": "ಪ್ರಸ್ತುತ ಬಡ್ಡಿ ದರಗಳು",
    "loanCategory": "ಸಾಲ ವರ್ಗ",
    "rate": "ಬಡ್ಡಿ ದರ (ವಾರ್ಷಿಕ)",
    "updatedOn": "{{date}} ರಂದು ದರಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ"
  },
  "reportPage": {
    "title": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    "generateTitle": "PDF ಸಾರಾಂಶವನ್ನು ರಚಿಸಿ",
    "description": "ಪ್ರಸ್ತುತ ಸಾಲ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಡೇಟಾದ PDF ಸಾರಾಂಶವನ್ನು ರಚಿಸಲು ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಕೆಳಗಿನ ಬಟన్ క్లిక్ చేయండి.",
    "infoText": "PDF ನಲ್ಲಿ ಪ್ರಮುಖ ಮೆಟ್ರಿಕ್‌ಗಳು, ಸಾಲದ ಪ್ರಕಾರದ ಬಡ್ಡಿ ದರಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್-ನಿರ್ದಿಷ್ಟ ಸಾಲ ಕೊಡುಗೆಗಳು ಇರುತ್ತವೆ.",
    "downloadButton": "PDF ರಚಿಸಿ ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    "imageAlt": "ಹಣಕಾಸು ವರದಿಯ ಶೈಲೀಕೃತ ನಿರೂಪಣೆ",
    "imageCaption": "ನಿಮ್ಮ ವ್ಯಾಪಕ ಸಾಲದ ಡೇಟಾ, ಸಾರಾಂಶಗೊಳಿಸಲಾಗಿದೆ."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
  },
  "formValidation": {
    "required": "ಈ ಕ್ಷೇತ್ರ ಅಗತ್ಯವಿದೆ.",
    "invalidEmail": "ಅಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸ.",
    "positiveNumber": "ಧನಾತ್ಮಕ ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು."
  },
  "pdf": {
    "summary": "ಸಾರಾಂಶ",
    "dashboardMetrics": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮೆಟ್ರಿಕ್‌ಗಳು"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/kok.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/ks.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/mai.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/ml.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "ഡാഷ്‌ബോർഡ്",
    "applyLoan": "വായ്പയ്ക്കായി അപേക്ഷിക്കുക",
    "compareLoans": "വായ്പകൾ താരതമ്യം ചെയ്യുക",
    "interestRates": "പലിശ നിരക്കുകൾ",
    "downloadReport": "റിപ്പോർട്ട് ഡൗൺലോഡ് ചെയ്യുക"
  },
  "dashboard": {
    "title": "വായ്പ ഡാഷ്‌ബോർഡ്",
    "totalLoans": "ആകെ വായ്പകൾ",
    "avgLoanSize": "ശരാശരി വായ്പ വലുപ്പം (INR)",
    "approvalRate": "അംഗീകാര നിരക്ക്",
    "aiSuggestions": {
      "title": "AI-പവർഡ് പ്രാദേശികവൽക്കരണ ഉൾക്കാഴ്ചകൾ",
      "description": "വായ്പ ഡാറ്റയ്ക്കായി സാംസ്കാരികമായി പ്രസക്തമായ ദൃശ്യവൽക്കരണവും വ്യാഖ്യാന നിർദ്ദേശങ്ങളും ലഭിക്കുന്നതിന് ഒരു ടാർഗെറ്റ് ജനസംഖ്യ നൽകുക.",
      "demographicLabel": "ടാർഗെറ്റ് ജനസംഖ്യ",
      "demographicPlaceholder": "ഉദാഹരണത്തിന്, നഗരപ്രദേശത്തെ യുവ പ്രൊഫഷണലുകൾ",
      "getSuggestions": "നിർദ്ദേശങ്ങൾ നേടുക",
      "visualizationSuggestion": "ദൃശ്യവൽക്കരണ നിർദ്ദേശം",
      "interpretationSuggestion": "വ്യാഖ്യാന നിർദ്ദേശം",
      "noSuggestions": "ഒരു ജനസംഖ്യ നൽകി AI ഉൾക്കാഴ്ചകൾ കാണുന്നതിന് 'നിർദ്ദേശങ്ങൾ നേടുക' ക്ലിക്ക് ചെയ്യുക.",
      "loadingSuggestions": "നിർദ്ദേശങ്ങൾ ലോഡ് ചെയ്യുന്നു...",
      "errorSuggestions": "നിർദ്ദേശങ്ങൾ ലഭ്യമാക്കാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക."
    },
    "recentActivity": "സമീപകാല പ്രവർത്തനം",
    "noRecentActivity": "പ്രദർശിപ്പിക്കാൻ സമീപകാല പ്രവർത്തനങ്ങളൊന്നും ഇല്ല.",
    "loanInterestRatesChart": {
      "title": "വായ്പ പലിശ നിരക്കുകളുടെ അവലോകനം",
      "description": "വിവിധ തരം വായ്പകൾക്കുള്ള പലിശ നിരക്കുകളുടെ ഒരു ദൃശ്യ താരതമ്യം."
    },
    "bankLoanRates": {
      "title": "ബാങ്ക് വായ്പ ഓഫറുകൾ",
      "description": "വിവിധ ബാങ്കുകളിൽ നിന്നുള്ള വിവിധ വായ്പകൾക്കുള്ള പലിശ നിരക്കുകൾ താരതമ്യം ചെയ്യുക.",
      "bankName": "ബാങ്കിന്റെ പേര്",
      "loanType": "വായ്പയുടെ തരം",
      "interestRate": "പലിശ നിരക്ക് (%)",
      "filters": {
        "searchPlaceholder": "ബാങ്ക് അല്ലെങ്കിൽ വായ്പയുടെ തരം അനുസരിച്ച് തിരയുക...",
        "selectBank": "ബാങ്ക് തിരഞ്ഞെടുക്കുക",
        "allBanks": "എല്ലാ ബാങ്കുകളും",
        "selectLoanType": "വായ്പയുടെ തരം തിരഞ്ഞെടുക്കുക",
        "allLoanTypes": "എല്ലാ വായ്പ തരങ്ങളും",
        "interestRateRange": "പലിശ നിരക്ക് പരിധി",
        "minRate": "കുറഞ്ഞ നിരക്ക്",
        "maxRate": "കൂടിയ നിരക്ക്",
        "selectBankCategory": "ബാങ്ക് വിഭാഗം തിരഞ്ഞെടുക്കുക",
        "allBankCategories": "എല്ലാ വിഭാഗങ്ങളും",
        "publicSector": "പൊതുമേഖല",
        "privateSector": "സ്വകാര്യമേഖല",
        "smallFinanceBank": "ചെറുകിട ധനകാര്യ ബാങ്ക്",
        "paymentBank": "പേയ്‌മെന്റ് ബാങ്ക്",
        "nbfc": "NBFC",
        "foreignBank": "വിദേശ ബാങ്ക്"
      },
      "downloadCsv": "CSV ഡൗൺലോഡ് ചെയ്യുക",
      "tooltip": {
        "tenure": "കാലാവധി: {{min}} - {{max}} മാസം",
        "maxAmount": "പരമാവധി തുക: {{amount}}",
        "processingFee": "പ്രോസസ്സിംഗ് ഫീസ്: {{fee}}",
        "rateType": "നിരക്ക് തരം: {{type}}"
      },
      "noResults": "നിങ്ങളുടെ നിലവിലെ ഫിൽട്ടറുകളുമായി പൊരുത്തപ്പെടുന്ന വായ്പാ ഉൽപ്പന്നങ്ങളൊന്നും കണ്ടെത്തിയില്ല."
    },
    "themeToggle": {
      "light": "ലൈറ്റ് മോഡിലേക്ക് മാറുക",
      "dark": "ഡാർക്ക് മോഡിലേക്ക് മാറുക",
      "toggle": "തീം മാറ്റുക"
    },
    "keyRateStatistics": {
      "title": "പ്രധാന നിരക്ക് സ്ഥിതിവിവരക്കണക്കുകൾ",
      "description": "നിലവിലെ ഫിൽട്ടറുകൾ അടിസ്ഥാനമാക്കിയുള്ള പലിശ നിരക്കുകളുടെ സംഗ്രഹം.",
      "overallAvgRate": "മൊത്തത്തിലുള്ള ശരാശരി നിരക്ക്",
      "overallMinRate": "മൊത്തത്തിലുള്ള കുറഞ്ഞ നിരക്ക്",
      "overallMaxRate": "മൊത്തത്തിലുള്ള കൂടിയ നിരക്ക്",
      "lowestAvgRateLoanType": "ഏറ്റവും മത്സരാധിഷ്ഠിതമായ വായ്പ തരം",
      "highestAvgRateLoanType": "ഏറ്റവും ചെലവേറിയ വായ്പ തരം",
      "avgRateSuffix": "ശരാശരി നിരക്ക്",
      "noData": "സ്ഥിതിവിവരക്കണക്കുകൾക്ക് മതിയായ ഡാറ്റയില്ല."
    },
    "bankRatesComparisonChart": {
      "title": "തിരഞ്ഞെടുത്ത വായ്പ തരത്തിനായുള്ള ബാങ്ക് നിരക്ക് താരതമ്യം",
      "description": "വിവിധ ബാങ്കുകൾക്കിടയിൽ പലിശ നിരക്കുകൾ എങ്ങനെ താരതമ്യം ചെയ്യുന്നുവെന്ന് കാണാൻ ഒരു വായ്പ തരം തിരഞ്ഞെടുക്കുക.",
      "selectLoanTypePlaceholder": "താരതമ്യം ചെയ്യാൻ ഒരു വായ്പ തരം തിരഞ്ഞെടുക്കുക",
      "noData": "തിരഞ്ഞെടുത്ത വായ്പ തരത്തിനും ഫിൽട്ടറുകൾക്കും ഡാറ്റ ലഭ്യമല്ല.",
      "yAxisLabel": "പലിശ നിരക്ക് (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "ഭവന വായ്പ",
      "description": "മത്സരാധിഷ്ഠിത നിരക്കിൽ നിങ്ങളുടെ സ്വപ്ന ഭവനത്തിന് ധനസഹായം നൽകുക.",
      "processingFee": "വായ്പ തുകയുടെ 1% വരെ"
    },
    "personal": {
      "name": "വ്യക്തിഗത വായ്പ",
      "description": "നിങ്ങളുടെ വ്യക്തിഗത ആവശ്യങ്ങൾക്കായി വഴക്കമുള്ള വായ്പകൾ.",
      "processingFee": "വായ്പ തുകയുടെ 1-2%"
    },
    "education": {
      "name": "വിദ്യാഭ്യാസ വായ്പ",
      "description": "ഞങ്ങളുടെ വിദ്യാഭ്യാസ ധനസഹായത്തോടെ നിങ്ങളുടെ ഭാവിയിൽ നിക്ഷേപിക്കുക.",
      "processingFee": "സാധാരണയായി 0.5-1%"
    },
    "vehicle": {
      "name": "വാഹന വായ്പ",
      "description": "ഞങ്ങളുടെ ആകർഷകമായ വാഹന വായ്പകളുമായി റോഡിലിറങ്ങുക.",
      "processingFee": "വായ്പ തുകയുടെ 1.5% വരെ"
    },
    "business": {
      "name": "ബിസിനസ് വായ്പ",
      "description": "ഞങ്ങളുടെ അനുയോജ്യമായ വായ്പകൾ ഉപയോഗിച്ച് നിങ്ങളുടെ ബിസിനസ്സ് വളർച്ചയ്ക്ക് ഇന്ധനം നൽകുക.",
      "processingFee": "വായ്പ തുകയുടെ 1-2.5%, നിബന്ധനകൾക്ക് വിധേയം"
    },
    "gold": {
      "name": "സ്വർണ്ണ വായ്പ",
      "description": "അടിയന്തിര സാമ്പത്തിക ആവശ്യങ്ങൾക്കായി നിങ്ങളുടെ സ്വർണ്ണ ആസ്തികൾ പ്രയോജനപ്പെടുത്തുക.",
      "processingFee": "വായ്പ തുകയുടെ 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "സ്ഥിരം",
      "floating": "മാറിക്കൊണ്ടിരിക്കുന്ന"
    }
  },
  "loanApplication": {
    "title": "വായ്പ അപേക്ഷ",
    "steps": {
      "personalDetails": "വ്യക്തിഗത വിവരങ്ങൾ",
      "incomeDetails": "വരുമാന വിവരങ്ങൾ",
      "documentUpload": "പ്രമാണങ്ങൾ അപ്‌ലോഡ് ചെയ്യുക",
      "reviewSubmit": "പരിശോധിക്കുക & സമർപ്പിക്കുക"
    },
    "next": "അടുത്തത്",
    "previous": "മുമ്പത്തെ",
    "submit": "അപേക്ഷ സമർപ്പിക്കുക",
    "selectLoanType": "വായ്പയുടെ തരം തിരഞ്ഞെടുക്കുക",
    "selectLoanTypePlaceholder": "ഒരു വായ്പ തരം തിരഞ്ഞെടുക്കുക...",
    "personalDetailsForm": {
      "fullName": "മുഴുവൻ പേര്",
      "fullNamePlaceholder": "നിങ്ങളുടെ മുഴുവൻ പേര് നൽകുക",
      "email": "ഇമെയിൽ വിലാസം",
      "emailPlaceholder": "നിങ്ങളുടെ ഇമെയിൽ നൽകുക",
      "phone": "ഫോൺ നമ്പർ",
      "phonePlaceholder": "നിങ്ങളുടെ ഫോൺ നമ്പർ നൽകുക"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "പ്രതിമാസ വരുമാനം (INR)",
      "monthlyIncomePlaceholderINR": "ഉദാഹരണത്തിന്, 50000",
      "employmentStatus": "തൊഴിൽ നില",
      "employmentStatusPlaceholder": "തൊഴിൽ നില തിരഞ്ഞെടുക്കുക",
      "employed": "തൊഴിൽ ചെയ്യുന്നയാൾ",
      "selfEmployed": "സ്വയം തൊഴിൽ",
      "unemployed": "തൊഴിൽരഹിതൻ"
    },
    "documentUploadForm": {
      "idProof": "തിരിച്ചറിയൽ രേഖ",
      "addressProof": "വിലാസ തെളിവ്",
      "uploadHint": "അപ്‌ലോഡ് ചെയ്യുന്നതിനായി ഫയൽ ഇവിടെ ക്ലിക്ക് ചെയ്യുക അല്ലെങ്കിൽ വലിച്ചിടുക",
      "notUploaded": "അപ്‌ലോഡ് ചെയ്തിട്ടില്ല"
    },
    "reviewSubmitForm": {
      "reviewDetails": "സമർപ്പിക്കുന്നതിന് മുമ്പ് ദയവായി നിങ്ങളുടെ അപേക്ഷാ വിശദാംശങ്ങൾ പരിശോധിക്കുക.",
      "submitting": "സമർപ്പിക്കുന്നു...",
      "loading": "വിശദാംശങ്ങൾ ലോഡ് ചെയ്യുന്നു..."
    },
    "applicationSubmitted": "അപേക്ഷ സമർപ്പിച്ചു!",
    "applicationSubmittedDesc": "നിങ്ങളുടെ വായ്പാ അപേക്ഷ വിജയകരമായി സമർപ്പിച്ചു. ഞങ്ങൾ ഉടൻ നിങ്ങളെ ബന്ധപ്പെടും."
  },
  "compareLoans": {
    "title": "വായ്പ ഓപ്ഷനുകൾ താരതമ്യം ചെയ്യുക",
    "loanTypeComparison": "വായ്പ തരം താരതമ്യം",
    "loanType": "വായ്പയുടെ തരം",
    "interestRate": "പലിശ നിരക്ക്",
    "maxTenure": "പരമാവധി കാലാവധി (മാസം)",
    "maxAmount": "പരമാവധി തുക (INR)",
    "calculateEMI": "EMI കണക്കാക്കുക",
    "selectForEMI": "EMI കണക്കുകൂട്ടലിനായി തിരഞ്ഞെടുക്കുക",
    "loanAmount": "വായ്പ തുക",
    "loanTenure": "വായ്പ കാലാവധി (മാസം)",
    "monthlyEMI": "പ്രതിമാസ EMI: {{emi}}",
    "enterAllDetails": "ദയവായി വായ്പ തുക, കാലാവധി എന്നിവ നൽകി പലിശ നിരക്ക് തിരഞ്ഞെടുക്കുക/നൽകുക.",
    "clickToCalculateEMI": "പ്രതിമാസ പേയ്‌മെന്റ് കാണുന്നതിന് 'EMI കണക്കാക്കുക' ക്ലിക്ക് ചെയ്യുക.",
    "usingSelectedRate": "തിരഞ്ഞെടുത്ത വായ്പ തരം നിരക്ക് ഉപയോഗിക്കുന്നു: {{rate}}%",
    "selectOrEnterRate": "മുകളിലുള്ള പട്ടികയിൽ നിന്ന് ഒരു വായ്പ തരം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ നേരിട്ട് ഒരു പലിശ നിരക്ക് നൽകുക.",
    "calculateEMIButton": "EMI കണക്കാക്കുക",
    "emiDetails": "ഇഎംഐ വിശദാംശങ്ങൾ",
    "loanRepaymentBreakdown": "വായ്പ തിരിച്ചടവ് വിഭജനം",
    "principalAmount": "അസൽ തുക",
    "totalInterest": "ആകെ പലിശ",
    "totalPayment": "ആകെ അടവ്"
  },
  "interestRatesPage": {
    "title": "നിലവിലെ പലിശ നിരക്കുകൾ",
    "loanCategory": "വായ്പ വിഭാഗം",
    "rate": "പലിശ നിരക്ക് (വാർഷികം)",
    "updatedOn": "{{date}}-ൽ നിരക്കുകൾ അപ്‌ഡേറ്റ് ചെയ്‌തു"
  },
  "reportPage": {
    "title": "ഡാഷ്‌ബോർഡ് റിപ്പോർട്ട് ഡൗൺലോഡ് ചെയ്യുക",
    "generateTitle": "PDF സംഗ്രഹം ഉണ്ടാക്കുക",
    "description": "നിലവിലെ വായ്പ ഡാഷ്‌ബോർഡ് ഡാറ്റയുടെ ഒരു PDF സംഗ്രഹം ഉണ്ടാക്കാനും ഡൗൺലോഡ് ചെയ്യാനും താഴെയുള്ള ബട്ടൺ ക്ലിക്ക് ചെയ്യുക.",
    "infoText": "PDF-ൽ പ്രധാനപ്പെട്ട മെട്രിക്കുകൾ, വായ്പ തരം അനുസരിച്ചുള്ള പലിശ നിരക്കുകൾ, ബാങ്ക്-നിർദ്ദിഷ്ട വായ്പ ഓഫറുകൾ എന്നിവ ഉൾപ്പെടും.",
    "downloadButton": "PDF ഉണ്ടാക്കി ഡൗൺലോഡ് ചെയ്യുക",
    "imageAlt": "ഒരു സാമ്പത്തിക റിപ്പോർട്ടിന്റെ ശൈലീകൃത പ്രാതിനിധ്യം",
    "imageCaption": "നിങ്ങളുടെ സമഗ്രമായ വായ്പ ഡാറ്റ, സംഗ്രഹിച്ചത്."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം."
  },
  "formValidation": {
    "required": "ഈ ഫീൽഡ് ആവശ്യമാണ്.",
    "invalidEmail": "അസാധുവായ ഇമെയിൽ വിലാസം.",
    "positiveNumber": "ഒരു പോസിറ്റീവ് സംഖ്യയായിരിക്കണം."
  },
  "pdf": {
    "summary": "സംഗ്രഹം",
    "dashboardMetrics": "ഡാഷ്‌ബോർഡ് മെട്രിക്കുകൾ"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/mni.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/mr.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "डॅशबोर्ड",
    "applyLoan": "कर्जासाठी अर्ज करा",
    "compareLoans": "कर्जांची तुलना करा",
    "interestRates": "व्याज दर",
    "downloadReport": "अहवाल डाउनलोड करा"
  },
  "dashboard": {
    "title": "कर्ज डॅशबोर्ड",
    "totalLoans": "एकूण कर्ज",
    "avgLoanSize": "सरासरी कर्जाचा आकार (INR)",
    "approvalRate": "मंजुरी दर",
    "aiSuggestions": {
      "title": "AI-समर्थित स्थानिकीकरण अंतर्दृष्टी",
      "description": "कर्ज डेटासाठी सांस्कृतिकदृष्ट्या संबंधित व्हिज्युअलायझेशन आणि व्याख्या सूचना मिळविण्यासाठी लक्ष्यित लोकसंख्या प्रविष्ट करा.",
      "demographicLabel": "लक्ष्यित लोकसंख्या",
      "demographicPlaceholder": "उदा. शहरी भागातील तरुण व्यावसायिक",
      "getSuggestions": "सूचना मिळवा",
      "visualizationSuggestion": "व्हिज्युअलायझेशन सूचना",
      "interpretationSuggestion": "व्याख्या सूचना",
      "noSuggestions": "एक लोकसंख्या प्रविष्ट करा आणि AI अंतर्दृष्टी पाहण्यासाठी 'सूचना मिळवा' वर क्लिक करा.",
      "loadingSuggestions": "सूचना लोड होत आहेत...",
      "errorSuggestions": "सूचना मिळू शकल्या नाहीत. कृपया पुन्हा प्रयत्न करा."
    },
    "recentActivity": "अलीकडील क्रियाकलाप",
    "noRecentActivity": "प्रदर्शित करण्यासाठी कोणताही अलीकडील क्रियाकलाप नाही.",
    "loanInterestRatesChart": {
      "title": "कर्ज व्याज दरांचे विहंगावलोकन",
      "description": "विविध प्रकारच्या कर्जांसाठी व्याज दरांची दृश्यात्मक तुलना।"
    },
    "bankLoanRates": {
      "title": "बँक कर्ज ऑफर",
      "description": "विविध बँकांकडून विविध कर्जांसाठी व्याज दरांची तुलना करा.",
      "bankName": "बँकेचे नाव",
      "loanType": "कर्जाचा प्रकार",
      "interestRate": "व्याज दर (%)",
      "filters": {
        "searchPlaceholder": "बँक किंवा कर्जाच्या प्रकारानुसार शोधा...",
        "selectBank": "बँक निवडा",
        "allBanks": "सर्व बँका",
        "selectLoanType": "कर्जाचा प्रकार निवडा",
        "allLoanTypes": "सर्व कर्जाचे प्रकार",
        "interestRateRange": "व्याज दर श्रेणी",
        "minRate": "किमान दर",
        "maxRate": "कमाल दर",
        "selectBankCategory": "बँक श्रेणी निवडा",
        "allBankCategories": "सर्व श्रेणी",
        "publicSector": "सार्वजनिक क्षेत्र",
        "privateSector": "खाजगी क्षेत्र",
        "smallFinanceBank": "लघु वित्त बँक",
        "paymentBank": "पेमेंट बँक",
        "nbfc": "NBFC",
        "foreignBank": "परदेशी बँक"
      },
      "downloadCsv": "CSV डाउनलोड करा",
      "tooltip": {
        "tenure": "कालावधी: {{min}} - {{max}} महिने",
        "maxAmount": "कमाल रक्कम: {{amount}}",
        "processingFee": "प्रक्रिया शुल्क: {{fee}}",
        "rateType": "दर प्रकार: {{type}}"
      },
      "noResults": "तुमच्या वर्तमान फिल्टरशी जुळणारे कोणतेही कर्ज उत्पादन नाही."
    },
    "themeToggle": {
      "light": "लाईट मोडवर स्विच करा",
      "dark": "डार्क मोडवर स्विच करा",
      "toggle": "थीम टॉगल करा"
    },
    "keyRateStatistics": {
      "title": "मुख्य दर आकडेवारी",
      "description": "सध्याच्या फिल्टरवर आधारित व्याज दरांचा सारांश.",
      "overallAvgRate": "एकूण सरासरी दर",
      "overallMinRate": "एकूण किमान दर",
      "overallMaxRate": "एकूण कमाल दर",
      "lowestAvgRateLoanType": "सर्वात स्पर्धात्मक कर्ज प्रकार",
      "highestAvgRateLoanType": "सर्वात महाग कर्ज प्रकार",
      "avgRateSuffix": "सरासरी दर",
      "noData": "आकडेवारीसाठी पुरेसा डेटा नाही."
    },
    "bankRatesComparisonChart": {
      "title": "निवडलेल्या कर्ज प्रकारासाठी बँक दरांची तुलना",
      "description": "विविध बँकांमध्ये व्याज दर कसे तुलना करतात हे पाहण्यासाठी कर्जाचा प्रकार निवडा.",
      "selectLoanTypePlaceholder": "तुलना करण्यासाठी कर्जाचा प्रकार निवडा",
      "noData": "निवडलेल्या कर्ज प्रकारासाठी आणि फिल्टरसाठी कोणताही डेटा उपलब्ध नाही.",
      "yAxisLabel": "व्याज दर (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "गृह कर्ज",
      "description": "स्पर्धात्मक दरांवर तुमच्या स्वप्नातील घरासाठी वित्तपुरवठा करा.",
      "processingFee": "कर्ज रकमेच्या 1% पर्यंत"
    },
    "personal": {
      "name": "वैयक्तिक कर्ज",
      "description": "तुमच्या वैयक्तिक गरजांसाठी लवचिक कर्ज.",
      "processingFee": "कर्ज रकमेच्या 1-2%"
    },
    "education": {
      "name": "शिक्षण कर्ज",
      "description": "आमच्या शिक्षण वित्तपुरवठ्यासह तुमच्या भविष्यात गुंतवणूक करा.",
      "processingFee": "सामान्यतः 0.5-1%"
    },
    "vehicle": {
      "name": "वाहन कर्ज",
      "description": "आमच्या आकर्षक वाहन कर्जासह रस्त्यावर उतरा.",
      "processingFee": "कर्ज रकमेच्या 1.5% पर्यंत"
    },
    "business": {
      "name": "व्यवसाय कर्ज",
      "description": "आमच्या तयार केलेल्या कर्जासह तुमच्या व्यवसायाच्या वाढीला चालना द्या.",
      "processingFee": "कर्ज रकमेच्या 1-2.5%, अटींच्या अधीन"
    },
    "gold": {
      "name": "सुवर्ण कर्ज",
      "description": "त्वरित आर्थिक गरजांसाठी तुमच्या सोन्याच्या मालमत्तेचा लाभ घ्या.",
      "processingFee": "कर्ज रकमेच्या 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "स्थिर",
      "floating": "अस्थिर"
    }
  },
  "loanApplication": {
    "title": "कर्ज अर्ज",
    "steps": {
      "personalDetails": "वैयक्तिक तपशील",
      "incomeDetails": "उत्पन्न तपशील",
      "documentUpload": "दस्तऐवज अपलोड",
      "reviewSubmit": "पुनरावलोकन करा आणि सबमिट करा"
    },
    "next": "पुढील",
    "previous": "मागील",
    "submit": "अर्ज सबमिट करा",
    "selectLoanType": "कर्जाचा प्रकार निवडा",
    "selectLoanTypePlaceholder": "कर्जाचा प्रकार निवडा...",
    "personalDetailsForm": {
      "fullName": "पूर्ण नाव",
      "fullNamePlaceholder": "तुमचे पूर्ण नाव प्रविष्ट करा",
      "email": "ईमेल पत्ता",
      "emailPlaceholder": "तुमचा ईमेल प्रविष्ट करा",
      "phone": "फोन नंबर",
      "phonePlaceholder": "तुमचा फोन नंबर प्रविष्ट करा"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "मासिक उत्पन्न (INR)",
      "monthlyIncomePlaceholderINR": "उदा. 50000",
      "employmentStatus": "रोजगार स्थिती",
      "employmentStatusPlaceholder": "रोजगार स्थिती निवडा",
      "employed": "नोकरदार",
      "selfEmployed": "स्वयंरोजगारित",
      "unemployed": "बेरोजगार"
    },
    "documentUploadForm": {
      "idProof": "ओळखपत्र",
      "addressProof": "पत्त्याचा पुरावा",
      "uploadHint": "अपलोड करण्यासाठी फाइलवर क्लिक करा किंवा ड्रॅग करा",
      "notUploaded": "अपलोड केलेले नाही"
    },
    "reviewSubmitForm": {
      "reviewDetails": "सबमिट करण्यापूर्वी कृपया तुमच्या अर्जाच्या तपशीलांचे पुनरावलोकन करा.",
      "submitting": "सबमिट करत आहे...",
      "loading": "तपशील लोड करत आहे..."
    },
    "applicationSubmitted": "अर्ज सबमिट झाला!",
    "applicationSubmittedDesc": "तुमचा कर्ज अर्ज यशस्वीरित्या सबमिट झाला आहे. आम्ही लवकरच तुमच्याशी संपर्क साधू."
  },
  "compareLoans": {
    "title": "कर्ज पर्यायांची तुलना करा",
    "loanTypeComparison": "कर्ज प्रकारांची तुलना",
    "loanType": "कर्जाचा प्रकार",
    "interestRate": "व्याज दर",
    "maxTenure": "कमाल कालावधी (महिने)",
    "maxAmount": "कमाल रक्कम (INR)",
    "calculateEMI": "EMI गणना करा",
    "selectForEMI": "EMI गणनेसाठी निवडा",
    "loanAmount": "कर्ज रक्कम",
    "loanTenure": "कर्ज कालावधी (महिने)",
    "monthlyEMI": "मासिक EMI: {{emi}}",
    "enterAllDetails": "कृपया कर्ज रक्कम, कालावधी प्रविष्ट करा आणि व्याज दर निवडा/प्रविष्ट करा.",
    "clickToCalculateEMI": "मासिक पेमेंट पाहण्यासाठी 'EMI गणना करा' वर क्लिक करा.",
    "usingSelectedRate": "निवडलेल्या कर्ज प्रकाराचा दर वापरून: {{rate}}%",
    "selectOrEnterRate": "वरील टेबलमधून कर्जाचा प्रकार निवडा किंवा व्यक्तिचलितपणे व्याज दर प्रविष्ट करा.",
    "calculateEMIButton": "EMI गणना करा",
    "emiDetails": "ईएमआय तपशील",
    "loanRepaymentBreakdown": "कर्ज परतफेड तपशील",
    "principalAmount": "मुद्दल रक्कम",
    "totalInterest": "एकूण व्याज",
    "totalPayment": "एकूण परतफेड"
  },
  "interestRatesPage": {
    "title": "सध्याचे व्याज दर",
    "loanCategory": "कर्ज श्रेणी",
    "rate": "व्याज दर (वार्षिक)",
    "updatedOn": "{{date}} रोजी दर अद्यतनित केले"
  },
  "reportPage": {
    "title": "डॅशबोर्ड अहवाल डाउनलोड करा",
    "generateTitle": "PDF सारांश तयार करा",
    "description": "सध्याच्या कर्ज डॅशबोर्ड डेटाचा PDF सारांश तयार करण्यासाठी आणि डाउनलोड करण्यासाठी खालील बटणावर क्लिक करा.",
    "infoText": "PDF मध्ये मुख्य मेट्रिक्स, कर्ज प्रकारानुसार व्याज दर आणि बँक-विशिष्ट कर्ज ऑफर समाविष्ट असतील.",
    "downloadButton": "PDF तयार करा आणि डाउनलोड करा",
    "imageAlt": "आर्थिक अहवालाचे शैलीकृत प्रतिनिधित्व",
    "imageCaption": "तुमचा व्यापक कर्ज डेटा, सारांशित."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. सर्व हक्क राखीव."
  },
  "formValidation": {
    "required": "हे क्षेत्र आवश्यक आहे.",
    "invalidEmail": "अवैध ईमेल पत्ता.",
    "positiveNumber": "धन संख्या असणे आवश्यक आहे."
  },
  "pdf": {
    "summary": "सारांश",
    "dashboardMetrics": "डॅशबोर्ड मेट्रिक्स"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/ne.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/or.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/pa.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/sa.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/sat.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/sd.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "Dashboard",
    "applyLoan": "Apply for Loan",
    "compareLoans": "Compare Loans",
    "interestRates": "Interest Rates",
    "downloadReport": "Download Report"
  },
  "dashboard": {
    "title": "Loan Dashboard",
    "totalLoans": "Total Loans",
    "avgLoanSize": "Average Loan Size (INR)",
    "approvalRate": "Approval Rate",
    "aiSuggestions": {
      "title": "AI-Powered Localization Insights",
      "description": "Enter a target demographic to get culturally relevant visualization and interpretation suggestions for the loan data.",
      "demographicLabel": "Target Demographic",
      "demographicPlaceholder": "e.g., Young Professionals in Urban Area",
      "getSuggestions": "Get Suggestions",
      "visualizationSuggestion": "Visualization Suggestion",
      "interpretationSuggestion": "Interpretation Suggestion",
      "noSuggestions": "Enter a demographic and click 'Get Suggestions' to see AI insights.",
      "loadingSuggestions": "Loading suggestions...",
      "errorSuggestions": "Could not fetch suggestions. Please try again."
    },
    "recentActivity": "Recent Activity",
    "noRecentActivity": "No recent activity to display.",
    "loanInterestRatesChart": {
      "title": "Loan Interest Rates Overview",
      "description": "A visual comparison of interest rates for different loan types."
    },
    "bankLoanRates": {
      "title": "Bank Loan Offerings",
      "description": "Compare interest rates for various loans from different banks.",
      "bankName": "Bank Name",
      "loanType": "Loan Type",
      "interestRate": "Interest Rate (%)",
      "filters": {
        "searchPlaceholder": "Search by bank or loan type...",
        "selectBank": "Select Bank",
        "allBanks": "All Banks",
        "selectLoanType": "Select Loan Type",
        "allLoanTypes": "All Loan Types",
        "interestRateRange": "Interest Rate Range",
        "minRate": "Min Rate",
        "maxRate": "Max Rate",
        "selectBankCategory": "Select Bank Category",
        "allBankCategories": "All Categories",
        "publicSector": "Public Sector",
        "privateSector": "Private Sector",
        "smallFinanceBank": "Small Finance Bank",
        "paymentBank": "Payment Bank",
        "nbfc": "NBFC",
        "foreignBank": "Foreign Bank"
      },
      "downloadCsv": "Download CSV",
      "tooltip": {
        "tenure": "Tenure: {{min}} - {{max}} months",
        "maxAmount": "Max Amount: {{amount}}",
        "processingFee": "Processing Fee: {{fee}}",
        "rateType": "Rate Type: {{type}}"
      },
       "noResults": "No loan products match your current filters."
    },
    "themeToggle": {
      "light": "Switch to Light Mode",
      "dark": "Switch to Dark Mode",
      "toggle": "Toggle theme"
    },
    "keyRateStatistics": {
      "title": "Key Rate Statistics",
      "description": "Summary of interest rates based on current filters.",
      "overallAvgRate": "Overall Avg. Rate",
      "overallMinRate": "Overall Min. Rate",
      "overallMaxRate": "Overall Max. Rate",
      "lowestAvgRateLoanType": "Most Competitive Loan Type",
      "highestAvgRateLoanType": "Most Expensive Loan Type",
      "avgRateSuffix": "Avg. Rate",
      "noData": "Not enough data for statistics."
    },
    "bankRatesComparisonChart": {
      "title": "Bank Rates Comparison for Selected Loan Type",
      "description": "Select a loan type to see how interest rates compare across different banks.",
      "selectLoanTypePlaceholder": "Select a Loan Type to Compare",
      "noData": "No data available for the selected loan type and filters.",
      "yAxisLabel": "Interest Rate (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "Home Loan",
      "description": "Finance your dream home with competitive rates.",
      "processingFee": "Up to 1% of loan amount"
    },
    "personal": {
      "name": "Personal Loan",
      "description": "Flexible loans for your personal needs.",
      "processingFee": "1-2% of loan amount"
    },
    "education": {
      "name": "Education Loan",
      "description": "Invest in your future with our education financing.",
      "processingFee": "Typically 0.5-1%"
    },
    "vehicle": {
      "name": "Vehicle Loan",
      "description": "Get on the road with our attractive vehicle loans.",
      "processingFee": "Up to 1.5% of loan amount"
    },
    "business": {
      "name": "Business Loan",
      "description": "Fuel your business growth with our tailored loans.",
      "processingFee": "1-2.5% of loan amount, subject to terms"
    },
    "gold": {
      "name": "Gold Loan",
      "description": "Leverage your gold assets for immediate financial needs.",
      "processingFee": "0.5-1.5% of loan amount"
    },
    "rateTypes": {
      "fixed": "Fixed",
      "floating": "Floating"
    }
  },
  "loanApplication": {
    "title": "Loan Application",
    "steps": {
      "personalDetails": "Personal Details",
      "incomeDetails": "Income Details",
      "documentUpload": "Document Upload",
      "reviewSubmit": "Review & Submit"
    },
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit Application",
    "selectLoanType": "Select Loan Type",
    "selectLoanTypePlaceholder": "Choose a loan type...",
    "personalDetailsForm": {
      "fullName": "Full Name",
      "fullNamePlaceholder": "Enter your full name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone number"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "Monthly Income (INR)",
      "monthlyIncomePlaceholderINR": "e.g., 50000",
      "employmentStatus": "Employment Status",
      "employmentStatusPlaceholder": "Select employment status",
      "employed": "Employed",
      "selfEmployed": "Self-Employed",
      "unemployed": "Unemployed"
    },
    "documentUploadForm": {
      "idProof": "ID Proof",
      "addressProof": "Address Proof",
      "uploadHint": "Click or drag file to this area to upload",
      "notUploaded": "Not Uploaded"
    },
    "reviewSubmitForm": {
      "reviewDetails": "Please review your application details before submitting.",
      "submitting": "Submitting...",
      "loading": "Loading details..."
    },
    "applicationSubmitted": "Application Submitted!",
    "applicationSubmittedDesc": "Your loan application has been successfully submitted. We will contact you shortly."
  },
  "compareLoans": {
    "title": "Compare Loan Options",
    "loanTypeComparison": "Loan Type Comparison",
    "loanType": "Loan Type",
    "interestRate": "Interest Rate",
    "maxTenure": "Max Tenure (Months)",
    "maxAmount": "Max Amount (INR)",
    "calculateEMI": "Calculate EMI",
    "selectForEMI": "Select for EMI Calc",
    "loanAmount": "Loan Amount",
    "loanTenure": "Loan Tenure (Months)",
    "monthlyEMI": "Monthly EMI: {{emi}}",
    "enterAllDetails": "Please enter Loan Amount, Tenure, and select/enter an Interest Rate.",
    "clickToCalculateEMI": "Click 'Calculate EMI' to see the monthly payment.",
    "usingSelectedRate": "Using selected loan type rate: {{rate}}%",
    "selectOrEnterRate": "Select a loan type from the table above or enter an interest rate manually.",
    "calculateEMIButton": "Calculate EMI"
  },
  "interestRatesPage": {
    "title": "Current Interest Rates",
    "loanCategory": "Loan Category",
    "rate": "Interest Rate (p.a.)",
    "updatedOn": "Rates updated on {{date}}"
  },
  "reportPage": {
    "title": "Download Dashboard Report",
    "generateTitle": "Generate PDF Summary",
    "description": "Click the button below to generate and download a PDF summary of the current loan dashboard data.",
    "infoText": "The PDF will include key metrics, loan type interest rates, and bank-specific loan offerings.",
    "downloadButton": "Generate and Download PDF",
    "imageAlt": "Stylized representation of a financial report",
    "imageCaption": "Your comprehensive loan data, summarized."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. All rights reserved."
  },
  "formValidation": {
    "required": "This field is required.",
    "invalidEmail": "Invalid email address.",
    "positiveNumber": "Must be a positive number."
  },
  "pdf": {
    "summary": "Summary",
    "dashboardMetrics": "Dashboard Metrics"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/ta.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "டாஷ்போர்டு",
    "applyLoan": "கடனுக்கு விண்ணப்பிக்கவும்",
    "compareLoans": "கடன்களை ஒப்பிடவும்",
    "interestRates": "வட்டி விகிதங்கள்",
    "downloadReport": "அறிக்கையை பதிவிறக்கவும்"
  },
  "dashboard": {
    "title": "கடன் டாஷ்போர்டு",
    "totalLoans": "மொத்த கடன்கள்",
    "avgLoanSize": "சராசரி கடன் அளவு (INR)",
    "approvalRate": "ஒப்புதல் விகிதம்",
    "aiSuggestions": {
      "title": "AI-இயங்கும் உள்ளூர்மயமாக்கல் நுண்ணறிவு",
      "description": "கடன் தரவுகளுக்கான கலாச்சார ரீதியாக பொருத்தமான காட்சிப்படுத்தல் மற்றும் விளக்கம் பரிந்துரைகளைப் பெற இலக்கு மக்கள்தொகையை உள்ளிடவும்.",
      "demographicLabel": "இலக்கு மக்கள்தொகை",
      "demographicPlaceholder": "எ.கா., நகர்ப்புறத்தில் உள்ள இளம் தொழில் வல்லுநர்கள்",
      "getSuggestions": "பரிந்துரைகளைப் பெறுங்கள்",
      "visualizationSuggestion": "காட்சிப்படுத்தல் பரிந்துரை",
      "interpretationSuggestion": "விளக்கம் பரிந்துரை",
      "noSuggestions": "ஒரு மக்கள்தொகையை உள்ளிட்டு AI நுண்ணறிவுகளைக் காண 'பரிந்துரைகளைப் பெறுங்கள்' என்பதைக் கிளிக் செய்யவும்.",
      "loadingSuggestions": "பரிந்துரைகள் ஏற்றப்படுகின்றன...",
      "errorSuggestions": "பரிந்துரைகளைப் பெற முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்."
    },
    "recentActivity": "சமீபத்திய செயல்பாடு",
    "noRecentActivity": "காட்சிப்படுத்த சமீபத்திய செயல்பாடு எதுவும் இல்லை.",
    "loanInterestRatesChart": {
      "title": "கடன் வட்டி விகிதங்களின் கண்ணோட்டம்",
      "description": "வெவ்வேறு வகையான கடன்களுக்கான வட்டி விகிதங்களின் காட்சி ஒப்பீடு."
    },
    "bankLoanRates": {
      "title": "வங்கி கடன் சலுகைகள்",
      "description": "பல்வேறு வங்கிகளில் இருந்து பல்வேறு கடன்களுக்கான வட்டி விகிதங்களை ஒப்பிடவும்.",
      "bankName": "வங்கியின் பெயர்",
      "loanType": "கடன் வகை",
      "interestRate": "வட்டி விகிதம் (%)",
      "filters": {
        "searchPlaceholder": "வங்கி அல்லது கடன் வகை மூலம் தேடவும்...",
        "selectBank": "வங்கியைத் தேர்ந்தெடுக்கவும்",
        "allBanks": "அனைத்து வங்கிகளும்",
        "selectLoanType": "கடன் வகையைத் தேர்ந்தெடுக்கவும்",
        "allLoanTypes": "அனைத்து கடன் வகைகளும்",
        "interestRateRange": "வட்டி விகித வரம்பு",
        "minRate": "குறைந்தபட்ச விகிதம்",
        "maxRate": "அதிகபட்ச விகிதம்",
        "selectBankCategory": "வங்கி வகையைத் தேர்ந்தெடுக்கவும்",
        "allBankCategories": "அனைத்து வகைகளும்",
        "publicSector": "பொதுத்துறை",
        "privateSector": "தனியார் துறை",
        "smallFinanceBank": "சிறிய நிதி வங்கி",
        "paymentBank": "பணம் செலுத்தும் வங்கி",
        "nbfc": "NBFC",
        "foreignBank": "வெளிநாட்டு வங்கி"
      },
      "downloadCsv": "CSV பதிவிறக்கவும்",
      "tooltip": {
        "tenure": "பதவிக்காலம்: {{min}} - {{max}} மாதங்கள்",
        "maxAmount": "அதிகபட்ச தொகை: {{amount}}",
        "processingFee": "செயலாக்க கட்டணம்: {{fee}}",
        "rateType": "விகித வகை: {{type}}"
      },
      "noResults": "உங்கள் தற்போதைய வடிப்பான்களுடன் எந்த கடன் தயாரிப்புகளும் பொருந்தவில்லை."
    },
    "themeToggle": {
      "light": "ஒளி முறைக்கு மாறவும்",
      "dark": "இருண்ட முறைக்கு மாறவும்",
      "toggle": "தீம் மாற்றவும்"
    },
    "keyRateStatistics": {
      "title": "முக்கிய விகித புள்ளிவிவரங்கள்",
      "description": "தற்போதைய வடிப்பான்களின் அடிப்படையில் வட்டி விகிதங்களின் சுருக்கம்.",
      "overallAvgRate": "ஒட்டுமொத்த சராசரி விகிதம்",
      "overallMinRate": "ஒட்டுமொத்த குறைந்தபட்ச விகிதம்",
      "overallMaxRate": "ஒட்டுமொத்த அதிகபட்ச விகிதம்",
      "lowestAvgRateLoanType": "மிகவும் போட்டித்தன்மை வாய்ந்த கடன் வகை",
      "highestAvgRateLoanType": "மிகவும் விலை உயர்ந்த கடன் வகை",
      "avgRateSuffix": "சராசரி விகிதம்",
      "noData": "புள்ளிவிவரங்களுக்கு போதுமான தரவு இல்லை."
    },
    "bankRatesComparisonChart": {
      "title": "தேர்ந்தெடுக்கப்பட்ட கடன் வகைக்கான வங்கி விகித ஒப்பீடு",
      "description": "பல்வேறு வங்கிகளுக்கு இடையே வட்டி விகிதங்கள் எவ்வாறு ஒப்பிடப்படுகின்றன என்பதைப் பார்க்க ஒரு கடன் வகையைத் தேர்ந்தெடுக்கவும்.",
      "selectLoanTypePlaceholder": "ஒப்பிடுவதற்கு ஒரு கடன் வகையைத் தேர்ந்தெடுக்கவும்",
      "noData": "தேர்ந்தெடுக்கப்பட்ட கடன் வகை மற்றும் வடிப்பான்களுக்கு தரவு எதுவும் கிடைக்கவில்லை.",
      "yAxisLabel": "வட்டி விகிதம் (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "வீட்டுக் கடன்",
      "description": "போட்டி விகிதங்களில் உங்கள் கனவு இல்லத்திற்கு நிதியளிக்கவும்.",
      "processingFee": "கடன் தொகையில் 1% வரை"
    },
    "personal": {
      "name": "தனிநபர் கடன்",
      "description": "உங்கள் தனிப்பட்ட தேவைகளுக்கு நெகிழ்வான கடன்கள்.",
      "processingFee": "கடன் தொகையில் 1-2%"
    },
    "education": {
      "name": "கல்விக் கடன்",
      "description": "எங்கள் கல்வி நிதியுதவியுடன் உங்கள் எதிர்காலத்தில் முதலீடு செய்யுங்கள்.",
      "processingFee": "பொதுவாக 0.5-1%"
    },
    "vehicle": {
      "name": "வாகனக் கடன்",
      "description": "எங்கள் கவர்ச்சிகரமான வாகனக் கடன்களுடன் சாலையில் செல்லுங்கள்.",
      "processingFee": "கடன் தொகையில் 1.5% வரை"
    },
    "business": {
      "name": "வணிகக் கடன்",
      "description": "எங்கள் தனிப்பயனாக்கப்பட்ட கடன்களுடன் உங்கள் வணிக வளர்ச்சியை ஊக்குவிக்கவும்.",
      "processingFee": "கடன் தொகையில் 1-2.5%, விதிமுறைகளுக்கு உட்பட்டது"
    },
    "gold": {
      "name": "தங்கக் கடன்",
      "description": "உடனடி நிதித் தேவைகளுக்கு உங்கள் தங்கச் சொத்துக்களைப் பயன்படுத்தவும்.",
      "processingFee": "கடன் தொகையில் 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "நிலையான",
      "floating": "மாறும்"
    }
  },
  "loanApplication": {
    "title": "கடன் விண்ணப்பம்",
    "steps": {
      "personalDetails": "தனிப்பட்ட விவரங்கள்",
      "incomeDetails": "வருமான விவரங்கள்",
      "documentUpload": "ஆவணப் பதிவேற்றம்",
      "reviewSubmit": "மதிப்பாய்வு செய்து சமர்ப்பிக்கவும்"
    },
    "next": "அடுத்து",
    "previous": "முந்தையது",
    "submit": "விண்ணப்பத்தைச் சமர்ப்பிக்கவும்",
    "selectLoanType": "கடன் வகையைத் தேர்ந்தெடுக்கவும்",
    "selectLoanTypePlaceholder": "ஒரு கடன் வகையைத் தேர்வுசெய்யவும்...",
    "personalDetailsForm": {
      "fullName": "முழு பெயர்",
      "fullNamePlaceholder": "உங்கள் முழு பெயரை உள்ளிடவும்",
      "email": "மின்னஞ்சல் முகவரி",
      "emailPlaceholder": "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
      "phone": "தொலைபேசி எண்",
      "phonePlaceholder": "உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "மாதாந்திர வருமானம் (INR)",
      "monthlyIncomePlaceholderINR": "எ.கா., 50000",
      "employmentStatus": "வேலைவாய்ப்பு நிலை",
      "employmentStatusPlaceholder": "வேலைவாய்ப்பு நிலையைத் தேர்ந்தெடுக்கவும்",
      "employed": "பணியமர்த்தப்பட்டவர்",
      "selfEmployed": "சுயதொழில் செய்பவர்",
      "unemployed": "வேலையில்லாதவர்"
    },
    "documentUploadForm": {
      "idProof": "அடையாளச் சான்று",
      "addressProof": "முகவரிச் சான்று",
      "uploadHint": "பதிவேற்ற இந்த பகுதிக்கு கோப்பை கிளிக் செய்யவும் அல்லது இழுக்கவும்",
      "notUploaded": "பதிவேற்றப்படவில்லை"
    },
    "reviewSubmitForm": {
      "reviewDetails": "சமர்ப்பிக்கும் முன் உங்கள் விண்ணப்ப விவரங்களை மதிப்பாய்வு செய்யவும்.",
      "submitting": "சமர்ப்பிக்கப்படுகிறது...",
      "loading": "விவரங்கள் ஏற்றப்படுகின்றன..."
    },
    "applicationSubmitted": "விண்ணப்பம் சமர்ப்பிக்கப்பட்டது!",
    "applicationSubmittedDesc": "உங்கள் கடன் விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது. நாங்கள் விரைவில் உங்களைத் தொடர்புகொள்வோம்."
  },
  "compareLoans": {
    "title": "கடன் விருப்பங்களை ஒப்பிடவும்",
    "loanTypeComparison": "கடன் வகை ஒப்பீடு",
    "loanType": "கடன் வகை",
    "interestRate": "வட்டி விகிதம்",
    "maxTenure": "அதிகபட்ச பதவிக்காலம் (மாதங்கள்)",
    "maxAmount": "அதிகபட்ச தொகை (INR)",
    "calculateEMI": "EMI கணக்கிடவும்",
    "selectForEMI": "EMI கணக்கீட்டிற்குத் தேர்ந்தெடுக்கவும்",
    "loanAmount": "கடன் தொகை",
    "loanTenure": "கடன் பதவிக்காலம் (மாதங்கள்)",
    "monthlyEMI": "மாதாந்திர EMI: {{emi}}",
    "enterAllDetails": "தயவுசெய்து கடன் தொகை, பதவிக்காலத்தை உள்ளிட்டு வட்டி விகிதத்தைத் தேர்ந்தெடுக்கவும்/உள்ளிடவும்.",
    "clickToCalculateEMI": "மாதாந்திர கட்டணத்தைப் பார்க்க 'EMI கணக்கிடவும்' என்பதைக் கிளிக் செய்யவும்.",
    "usingSelectedRate": "தேர்ந்தெடுக்கப்பட்ட கடன் வகை விகிதத்தைப் பயன்படுத்துகிறது: {{rate}}%",
    "selectOrEnterRate": "மேலே உள்ள அட்டவணையில் இருந்து ஒரு கடன் வகையைத் தேர்ந்தெடுக்கவும் அல்லது கைமுறையாக ஒரு வட்டி விகிதத்தை உள்ளிடவும்.",
    "calculateEMIButton": "EMI கணக்கிடவும்",
    "emiDetails": "EMI விவரங்கள்",
    "loanRepaymentBreakdown": "கடன் திருப்பிச் செலுத்தும் விவரம்",
    "principalAmount": "அசல் தொகை",
    "totalInterest": "மொத்த வட்டி",
    "totalPayment": "மொத்த கட்டணம்"
  },
  "interestRatesPage": {
    "title": "தற்போதைய வட்டி விகிதங்கள்",
    "loanCategory": "கடன் வகை",
    "rate": "வட்டி விகிதம் (ஆண்டுக்கு)",
    "updatedOn": "{{date}} அன்று விகிதங்கள் புதுப்பிக்கப்பட்டன"
  },
  "reportPage": {
    "title": "டாஷ்போர்டு அறிக்கையைப் பதிவிறக்கவும்",
    "generateTitle": "PDF சுருக்கத்தை உருவாக்கவும்",
    "description": "தற்போதைய கடன் டாஷ்போர்டு தரவின் PDF சுருக்கத்தை உருவாக்க மற்றும் பதிவிறக்க கீழே உள்ள பொத்தானைக் கிளிக் செய்யவும்.",
    "infoText": "PDF இல் முக்கிய அளவீடுகள், கடன் வகை வட்டி விகிதங்கள் மற்றும் வங்கி-குறிப்பிட்ட கடன் சலுகைகள் ஆகியவை அடங்கும்.",
    "downloadButton": "PDF உருவாக்கி பதிவிறக்கவும்",
    "imageAlt": "ஒரு நிதி அறிக்கையின் பாணியிலான பிரதிநிதித்துவம்",
    "imageCaption": "உங்கள் விரிவான கடன் தரவு, சுருக்கப்பட்டது."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
  },
  "formValidation": {
    "required": "இந்த புலம் தேவை.",
    "invalidEmail": "செல்லாத மின்னஞ்சல் முகவரி.",
    "positiveNumber": "ஒரு நேர்மறை எண்ணாக இருக்க வேண்டும்."
  },
  "pdf": {
    "summary": "சுருக்கம்",
    "dashboardMetrics": "டாஷ்போர்டு அளவீடுகள்"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/te.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "డాష్‌బోర్డ్",
    "applyLoan": "రుణం కోసం దరఖాస్తు చేసుకోండి",
    "compareLoans": "రుణాలను పోల్చండి",
    "interestRates": "వడ్డీ రేట్లు",
    "downloadReport": "నివేదికను డౌన్‌లోడ్ చేయండి"
  },
  "dashboard": {
    "title": "రుణ డాష్‌బోర్డ్",
    "totalLoans": "మొత్తం రుణాలు",
    "avgLoanSize": "సగటు రుణ పరిమాణం (INR)",
    "approvalRate": "ఆమోదం రేటు",
    "aiSuggestions": {
      "title": "AI-ఆధారిత స్థానికీకరణ అంతర్దృష్టులు",
      "description": "రుణ డేటా కోసం సాంస్కృతికంగా సంబంధిత విజువలైజేషన్ మరియు వ్యాఖ్యాన సూచనలను పొందడానికి లక్ష్య జనాభాను నమోదు చేయండి.",
      "demographicLabel": "లక్ష్య జనాభా",
      "demographicPlaceholder": "ఉదా., పట్టణ ప్రాంతంలోని యువ నిపుణులు",
      "getSuggestions": "సూచనలను పొందండి",
      "visualizationSuggestion": "విజువలైజేషన్ సూచన",
      "interpretationSuggestion": "వ్యాఖ్యాన సూచన",
      "noSuggestions": "ఒక జనాభాను నమోదు చేసి, AI అంతర్దృష్టులను చూడటానికి 'సూచనలను పొందండి' క్లిక్ చేయండి.",
      "loadingSuggestions": "సూచనలు లోడ్ అవుతున్నాయి...",
      "errorSuggestions": "సూచనలను పొందలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి."
    },
    "recentActivity": "ఇటీవలి కార్యాచరణ",
    "noRecentActivity": "ప్రదర్శించడానికి ఇటీవలి కార్యాచరణ ఏదీ లేదు.",
    "loanInterestRatesChart": {
      "title": "రుణ వడ్డీ రేట్ల అవలోకనం",
      "description": "వివిధ రకాల రుణాల కోసం వడ్డీ రేట్ల దృశ్య పోలిక."
    },
    "bankLoanRates": {
      "title": "బ్యాంక్ రుణ ఆఫర్‌లు",
      "description": "వివిధ బ్యాంకుల నుండి వివిధ రుణాల కోసం వడ్డీ రేట్లను పోల్చండి.",
      "bankName": "బ్యాంక్ పేరు",
      "loanType": "రుణ రకం",
      "interestRate": "వడ్డీ రేటు (%)",
      "filters": {
        "searchPlaceholder": "బ్యాంక్ లేదా రుణ రకం ద్వారా శోధించండి...",
        "selectBank": "బ్యాంక్‌ను ఎంచుకోండి",
        "allBanks": "అన్ని బ్యాంకులు",
        "selectLoanType": "రుణ రకాన్ని ఎంచుకోండి",
        "allLoanTypes": "అన్ని రుణ రకాలు",
        "interestRateRange": "వడ్డీ రేటు పరిధి",
        "minRate": "కనిష్ట రేటు",
        "maxRate": "గరిష్ట రేటు",
        "selectBankCategory": "బ్యాంక్ వర్గాన్ని ఎంచుకోండి",
        "allBankCategories": "అన్ని వర్గాలు",
        "publicSector": "ప్రభుత్వ రంగం",
        "privateSector": "ప్రైవేట్ రంగం",
        "smallFinanceBank": "చిన్న ఫైనాన్స్ బ్యాంక్",
        "paymentBank": "చెల్లింపు బ్యాంక్",
        "nbfc": "NBFC",
        "foreignBank": "విదేశీ బ్యాంక్"
      },
      "downloadCsv": "CSV డౌన్‌లోడ్ చేయండి",
      "tooltip": {
        "tenure": "కాలపరిమితి: {{min}} - {{max}} నెలలు",
        "maxAmount": "గరిష్ట మొత్తం: {{amount}}",
        "processingFee": "ప్రాసెసింగ్ ఫీజు: {{fee}}",
        "rateType": "రేటు రకం: {{type}}"
      },
      "noResults": "మీ ప్రస్తుత ఫిల్టర్‌లకు ఏ రుణ ఉత్పత్తులు సరిపోలడం లేదు."
    },
    "themeToggle": {
      "light": "లైట్ మోడ్‌కు మారండి",
      "dark": "డార్క్ మోడ్‌కు మారండి",
      "toggle": "థీమ్‌ను టోగుల్ చేయండి"
    },
    "keyRateStatistics": {
      "title": "కీలక రేటు గణాంకాలు",
      "description": "ప్రస్తుత ఫిల్టర్‌ల ఆధారంగా వడ్డీ రేట్ల సారాంశం.",
      "overallAvgRate": "మొత్తం సగటు రేటు",
      "overallMinRate": "మొత్తం కనిష్ట రేటు",
      "overallMaxRate": "మొత్తం గరిష్ట రేటు",
      "lowestAvgRateLoanType": "అత్యంత పోటీతత్వ రుణ రకం",
      "highestAvgRateLoanType": "అత్యంత ఖరీదైన రుణ రకం",
      "avgRateSuffix": "సగటు రేటు",
      "noData": "గణాంకాలకు తగినంత డేటా లేదు."
    },
    "bankRatesComparisonChart": {
      "title": "ఎంచుకున్న రుణ రకం కోసం బ్యాంక్ రేట్ల పోలిక",
      "description": "వివిధ బ్యాంకుల మధ్య వడ్డీ రేట్లు ఎలా పోల్చబడతాయో చూడటానికి రుణ రకాన్ని ఎంచుకోండి.",
      "selectLoanTypePlaceholder": "పోల్చడానికి రుణ రకాన్ని ఎంచుకోండి",
      "noData": "ఎంచుకున్న రుణ రకం మరియు ఫిల్టర్‌ల కోసం డేటా అందుబాటులో లేదు.",
      "yAxisLabel": "వడ్డీ రేటు (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "గృహ రుణం",
      "description": "పోటీ రేట్లలో మీ కలల ఇంటికి ఆర్థిక సహాయం చేయండి.",
      "processingFee": "రుణ మొత్తంలో 1% వరకు"
    },
    "personal": {
      "name": "వ్యక్తిగత రుణం",
      "description": "మీ వ్యక్తిగత అవసరాల కోసం సౌకర్యవంతమైన రుణాలు.",
      "processingFee": "రుణ మొత్తంలో 1-2%"
    },
    "education": {
      "name": "విద్యా రుణం",
      "description": "మా విద్యా ఫైనాన్సింగ్‌తో మీ భవిష్యత్తులో పెట్టుబడి పెట్టండి.",
      "processingFee": "సాధారణంగా 0.5-1%"
    },
    "vehicle": {
      "name": "వాహన రుణం",
      "description": "మా ఆకర్షణీయమైన వాహన రుణాలతో రహదారిపైకి వెళ్లండి.",
      "processingFee": "రుణ మొత్తంలో 1.5% వరకు"
    },
    "business": {
      "name": "వ్యాపార రుణం",
      "description": "మా అనుకూల రుణాలతో మీ వ్యాపార వృద్ధికి ఇంధనం నింపండి.",
      "processingFee": "రుణ మొత్తంలో 1-2.5%, నిబంధనలకు లోబడి"
    },
    "gold": {
      "name": "బంగారు రుణం",
      "description": "తక్షణ ఆర్థిక అవసరాల కోసం మీ బంగారు ఆస్తులను పరపతి చేయండి.",
      "processingFee": "రుణ మొత్తంలో 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "స్థిర",
      "floating": "తేలియాడే"
    }
  },
  "loanApplication": {
    "title": "రుణ దరఖాస్తు",
    "steps": {
      "personalDetails": "వ్యక్తిగత వివరాలు",
      "incomeDetails": "ఆదాయ వివరాలు",
      "documentUpload": "పత్రాల అప్‌లోడ్",
      "reviewSubmit": "సమీక్షించి సమర్పించండి"
    },
    "next": "తదుపరి",
    "previous": "మునుపటి",
    "submit": "దరఖాస్తును సమర్పించండి",
    "selectLoanType": "రుణ రకాన్ని ఎంచుకోండి",
    "selectLoanTypePlaceholder": "రుణ రకాన్ని ఎంచుకోండి...",
    "personalDetailsForm": {
      "fullName": "పూర్తి పేరు",
      "fullNamePlaceholder": "మీ పూర్తి పేరును నమోదు చేయండి",
      "email": "ఇమెయిల్ చిరునామా",
      "emailPlaceholder": "మీ ఇమెయిల్‌ను నమోదు చేయండి",
      "phone": "ఫోన్ నంబర్",
      "phonePlaceholder": "మీ ఫోన్ నంబర్‌ను నమోదు చేయండి"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "నెలవారీ ఆదాయం (INR)",
      "monthlyIncomePlaceholderINR": "ఉదా., 50000",
      "employmentStatus": "ఉద్యోగ స్థితి",
      "employmentStatusPlaceholder": "ఉద్యోగ స్థితిని ఎంచుకోండి",
      "employed": "ఉద్యోగి",
      "selfEmployed": "స్వయం ఉపాధి",
      "unemployed": "నిరుద్యోగి"
    },
    "documentUploadForm": {
      "idProof": "గుర్తింపు రుజువు",
      "addressProof": "చిరునామా రుజువు",
      "uploadHint": "అప్‌లోడ్ చేయడానికి ఈ ప్రాంతానికి ఫైల్‌ను క్లిక్ చేయండి లేదా లాగండి",
      "notUploaded": "అప్‌లోడ్ చేయబడలేదు"
    },
    "reviewSubmitForm": {
      "reviewDetails": "సమర్పించే ముందు దయచేసి మీ దరఖాస్తు వివరాలను సమీక్షించండి.",
      "submitting": "సమర్పిస్తోంది...",
      "loading": "వివరాలు లోడ్ అవుతున్నాయి..."
    },
    "applicationSubmitted": "దరఖాస్తు సమర్పించబడింది!",
    "applicationSubmittedDesc": "మీ రుణ దరఖాస్తు విజయవంతంగా సమర్పించబడింది. మేము త్వరలో మిమ్మల్ని సంప్రదిస్తాము."
  },
  "compareLoans": {
    "title": "రుణ ఎంపికలను పోల్చండి",
    "loanTypeComparison": "రుణ రకం పోలిక",
    "loanType": "రుణ రకం",
    "interestRate": "వడ్డీ రేటు",
    "maxTenure": "గరిష్ట కాలపరిమితి (నెలలు)",
    "maxAmount": "గరిష్ట మొత్తం (INR)",
    "calculateEMI": "EMI లెక్కించండి",
    "selectForEMI": "EMI లెక్కల కోసం ఎంచుకోండి",
    "loanAmount": "రుణ మొత్తం",
    "loanTenure": "రుణ కాలపరిమితి (నెలలు)",
    "monthlyEMI": "నెలవారీ EMI: {{emi}}",
    "enterAllDetails": "దయచేసి రుణ మొత్తం, కాలపరిమితిని నమోదు చేసి, వడ్డీ రేటును ఎంచుకోండి/నమోదు చేయండి.",
    "clickToCalculateEMI": "నెలవారీ చెల్లింపును చూడటానికి 'EMI లెక్కించండి' క్లిక్ చేయండి.",
    "usingSelectedRate": "ఎంచుకున్న రుణ రకం రేటును ఉపయోగిస్తోంది: {{rate}}%",
    "selectOrEnterRate": "పై పట్టిక నుండి రుణ రకాన్ని ఎంచుకోండి లేదా మాన్యువల్‌గా వడ్డీ రేటును నమోదు చేయండి.",
    "calculateEMIButton": "EMI లెక్కించండి",
    "emiDetails": "EMI వివరాలు",
    "loanRepaymentBreakdown": "రుణ తిరిగి చెల్లింపు విచ్ఛిన్నం",
    "principalAmount": "అసలు మొత్తం",
    "totalInterest": "మొత్తం వడ్డీ",
    "totalPayment": "మొత్తం చెల్లింపు"
  },
  "interestRatesPage": {
    "title": "ప్రస్తుత వడ్డీ రేట్లు",
    "loanCategory": "రుణ వర్గం",
    "rate": "వడ్డీ రేటు (వార్షిక)",
    "updatedOn": "{{date}} న రేట్లు నవీకరించబడ్డాయి"
  },
  "reportPage": {
    "title": "డాష్‌బోర్డ్ నివేదికను డౌన్‌లోడ్ చేయండి",
    "generateTitle": "PDF సారాంశాన్ని రూపొందించండి",
    "description": "ప్రస్తుత రుణ డాష్‌బోర్డ్ డేటా యొక్క PDF సారాంశాన్ని రూపొందించడానికి మరియు డౌన్‌లోడ్ చేయడానికి దిగువ బటన్‌ను క్లిక్ చేయండి.",
    "infoText": "PDFలో కీలక కొలమానాలు, రుణ రకం వడ్డీ రేట్లు మరియు బ్యాంక్-నిర్దిష్ట రుణ ఆఫర్‌లు ఉంటాయి.",
    "downloadButton": "PDFని రూపొందించి డౌన్‌లోడ్ చేయండి",
    "imageAlt": "ఆర్థిక నివేదిక యొక్క శైలీకృత ప్రాతినిధ్యం",
    "imageCaption": "మీ సమగ్ర రుణ డేటా, సంగ్రహించబడింది."
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. సర్వ హక్కులు ప్రత్యేకించబడ్డాయి."
  },
  "formValidation": {
    "required": "ఈ ఫీల్డ్ అవసరం.",
    "invalidEmail": "చెల్లని ఇమెయిల్ చిరునామా.",
    "positiveNumber": "ధనాత్మక సంఖ్య అయి ఉండాలి."
  },
  "pdf": {
    "summary": "సారాంశం",
    "dashboardMetrics": "డాష్‌బోర్డ్ కొలమానాలు"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/locales/ur.json:
```json
{
  "appName": "LoanView",
  "nav": {
    "dashboard": "ڈیش بورڈ",
    "applyLoan": "قرض کے لئے درخواست دیں",
    "compareLoans": "قرضوں کا موازنہ کریں",
    "interestRates": "سود کی شرحیں",
    "downloadReport": "رپورٹ ڈاؤن لوڈ کریں"
  },
  "dashboard": {
    "title": "قرض ڈیش بورڈ",
    "totalLoans": "کل قرضے",
    "avgLoanSize": "اوسط قرض کا سائز (INR)",
    "approvalRate": "منظوری کی شرح",
    "aiSuggestions": {
      "title": "AI سے چلنے والی لوکلائزیشن بصیرتیں",
      "description": "قرض کے ڈیٹا کے لئے ثقافتی طور پر متعلقہ تصوراتی اور تشریحی تجاویز حاصل کرنے کے لئے ہدف آبادی درج کریں۔",
      "demographicLabel": "ہدف آبادی",
      "demographicPlaceholder": "مثال کے طور پر، شہری علاقے میں نوجوان پیشہ ور افراد",
      "getSuggestions": "تجاویز حاصل کریں",
      "visualizationSuggestion": "تصوراتی تجویز",
      "interpretationSuggestion": "تشریحی تجویز",
      "noSuggestions": "ایک آبادی درج کریں اور AI بصیرتیں دیکھنے کے لئے 'تجاویز حاصل کریں' پر کلک کریں۔",
      "loadingSuggestions": "تجاویز لوڈ ہو رہی ہیں...",
      "errorSuggestions": "تجاویز حاصل نہیں کی جا سکیں۔ براہ کرم دوبارہ کوشش کریں۔"
    },
    "recentActivity": "حالیہ سرگرمی",
    "noRecentActivity": "دکھانے کے لئے کوئی حالیہ سرگرمی نہیں ہے۔",
    "loanInterestRatesChart": {
      "title": "قرض کی سود کی شرحوں کا جائزہ",
      "description": "مختلف قسم کے قرضوں کے لئے سود کی شرحوں کا بصری موازنہ۔"
    },
    "bankLoanRates": {
      "title": "بینک لون آفرز",
      "description": "مختلف بینکوں سے مختلف قرضوں کے لئے سود کی شرحوں کا موازنہ کریں۔",
      "bankName": "بینک کا نام",
      "loanType": "قرض کی قسم",
      "interestRate": "سود کی شرح (%)",
      "filters": {
        "searchPlaceholder": "بینک یا قرض کی قسم سے تلاش کریں...",
        "selectBank": "بینک منتخب کریں",
        "allBanks": "تمام بینک",
        "selectLoanType": "قرض کی قسم منتخب کریں",
        "allLoanTypes": "تمام قرض کی قسمیں",
        "interestRateRange": "سود کی شرح کی حد",
        "minRate": "کم از کم شرح",
        "maxRate": "زیادہ سے زیادہ شرح",
        "selectBankCategory": "بینک کیٹیگری منتخب کریں",
        "allBankCategories": "تمام کیٹیگریز",
        "publicSector": "عوامی شعبہ",
        "privateSector": "نجی شعبہ",
        "smallFinanceBank": "چھوٹا مالیاتی بینک",
        "paymentBank": "ادائیگی بینک",
        "nbfc": "NBFC",
        "foreignBank": "غیر ملکی بینک"
      },
      "downloadCsv": "CSV ڈاؤن لوڈ کریں",
      "tooltip": {
        "tenure": "مدت: {{min}} - {{max}} ماہ",
        "maxAmount": "زیادہ سے زیادہ رقم: {{amount}}",
        "processingFee": "پروسیسنگ فیس: {{fee}}",
        "rateType": "شرح کی قسم: {{type}}"
      },
      "noResults": "آپ کے موجودہ فلٹرز سے کوئی قرض کی مصنوعات مماثل نہیں ہیں۔"
    },
    "themeToggle": {
      "light": "لائٹ موڈ میں تبدیل کریں",
      "dark": "ڈارک موڈ میں تبدیل کریں",
      "toggle": "تھیم تبدیل کریں"
    },
    "keyRateStatistics": {
      "title": "کلیدی شرح کے اعدادوشمار",
      "description": "موجودہ فلٹرز کی بنیاد پر سود کی شرحوں کا خلاصہ۔",
      "overallAvgRate": "مجموعی اوسط شرح",
      "overallMinRate": "مجموعی کم از کم شرح",
      "overallMaxRate": "مجموعی زیادہ سے زیادہ شرح",
      "lowestAvgRateLoanType": "سب سے زیادہ مسابقتی قرض کی قسم",
      "highestAvgRateLoanType": "سب سے مہنگی قرض کی قسم",
      "avgRateSuffix": "اوسط شرح",
      "noData": "اعدادوشمار کے لئے کافی ڈیٹا نہیں ہے۔"
    },
    "bankRatesComparisonChart": {
      "title": "منتخب کردہ قرض کی قسم کے لئے بینک کی شرحوں کا موازنہ",
      "description": "مختلف بینکوں کے درمیان سود کی شرحیں کیسے موازنہ کرتی ہیں یہ دیکھنے کے لئے قرض کی قسم منتخب کریں۔",
      "selectLoanTypePlaceholder": "موازنہ کرنے کے لئے قرض کی قسم منتخب کریں",
      "noData": "منتخب کردہ قرض کی قسم اور فلٹرز کے لئے کوئی ڈیٹا دستیاب نہیں ہے۔",
      "yAxisLabel": "سود کی شرح (%)"
    }
  },
  "loanTypes": {
    "home": {
      "name": "ہوم لون",
      "description": "مسابقتی شرحوں پر اپنے خوابوں کے گھر کی مالی اعانت کریں۔",
      "processingFee": "قرض کی رقم کا 1% تک"
    },
    "personal": {
      "name": "پرسنل لون",
      "description": "آپ کی ذاتی ضروریات کے لئے لچکدار قرضے۔",
      "processingFee": "قرض کی رقم کا 1-2%"
    },
    "education": {
      "name": "تعلیمی قرض",
      "description": "ہماری تعلیمی مالی اعانت کے ساتھ اپنے مستقبل میں سرمایہ کاری کریں۔",
      "processingFee": "عام طور پر 0.5-1%"
    },
    "vehicle": {
      "name": "گاڑی کا قرض",
      "description": "ہماری پرکشش گاڑیوں کے قرضوں کے ساتھ سڑک پر نکلیں۔",
      "processingFee": "قرض کی رقم کا 1.5% تک"
    },
    "business": {
      "name": "کاروباری قرض",
      "description": "ہمارے موزوں قرضوں کے ساتھ اپنے کاروبار کی ترقی کو فروغ دیں۔",
      "processingFee": "قرض کی رقم کا 1-2.5%، شرائط کے ساتھ مشروط"
    },
    "gold": {
      "name": "سونے کا قرض",
      "description": "فوری مالی ضروریات کے لئے اپنے سونے کے اثاثوں کا فائدہ اٹھائیں۔",
      "processingFee": "قرض کی رقم کا 0.5-1.5%"
    },
    "rateTypes": {
      "fixed": "مقررہ",
      "floating": "تیرتا ہوا"
    }
  },
  "loanApplication": {
    "title": "قرض کی درخواست",
    "steps": {
      "personalDetails": "ذاتی تفصیلات",
      "incomeDetails": "آمدنی کی تفصیلات",
      "documentUpload": "دستاویز اپ لوڈ",
      "reviewSubmit": "جائزہ لیں اور جمع کروائیں"
    },
    "next": "اگلا",
    "previous": "پچھلا",
    "submit": "درخواست جمع کروائیں",
    "selectLoanType": "قرض کی قسم منتخب کریں",
    "selectLoanTypePlaceholder": "قرض کی قسم منتخب کریں...",
    "personalDetailsForm": {
      "fullName": "پورا نام",
      "fullNamePlaceholder": "اپنا پورا نام درج کریں",
      "email": "ای میل ایڈریس",
      "emailPlaceholder": "اپنا ای میل درج کریں",
      "phone": "فون نمبر",
      "phonePlaceholder": "اپنا فون نمبر درج کریں"
    },
    "incomeDetailsForm": {
      "monthlyIncome": "ماہانہ آمدنی (INR)",
      "monthlyIncomePlaceholderINR": "مثال کے طور پر، 50000",
      "employmentStatus": "ملازمت کی حیثیت",
      "employmentStatusPlaceholder": "ملازمت کی حیثیت منتخب کریں",
      "employed": "ملازم",
      "selfEmployed": "خود ملازم",
      "unemployed": "بے روزگار"
    },
    "documentUploadForm": {
      "idProof": "شناختی ثبوت",
      "addressProof": "پتہ کا ثبوت",
      "uploadHint": "اپ لوڈ کرنے کے لئے اس علاقے میں فائل پر کلک کریں یا گھسیٹیں",
      "notUploaded": "اپ لوڈ نہیں کیا گیا"
    },
    "reviewSubmitForm": {
      "reviewDetails": "جمع کروانے سے پہلے براہ کرم اپنی درخواست کی تفصیلات کا جائزہ لیں۔",
      "submitting": "جمع کیا جا رہا ہے...",
      "loading": "تفصیلات لوڈ ہو رہی ہیں..."
    },
    "applicationSubmitted": "درخواست جمع ہوگئی!",
    "applicationSubmittedDesc": "آپ کی قرض کی درخواست کامیابی کے ساتھ جمع کر دی گئی ہے۔ ہم جلد ہی آپ سے رابطہ کریں گے۔"
  },
  "compareLoans": {
    "title": "قرض کے اختیارات کا موازنہ کریں",
    "loanTypeComparison": "قرض کی قسم کا موازنہ",
    "loanType": "قرض کی قسم",
    "interestRate": "سود کی شرح",
    "maxTenure": "زیادہ سے زیادہ مدت (مہینے)",
    "maxAmount": "زیادہ سے زیادہ رقم (INR)",
    "calculateEMI": "EMI کا حساب لگائیں",
    "selectForEMI": "EMI کیلکولیشن کے لئے منتخب کریں",
    "loanAmount": "قرض کی رقم",
    "loanTenure": "قرض کی مدت (مہینے)",
    "monthlyEMI": "ماہانہ EMI: {{emi}}",
    "enterAllDetails": "براہ کرم قرض کی رقم، مدت درج کریں، اور سود کی شرح منتخب/درج کریں۔",
    "clickToCalculateEMI": "ماہانہ ادائیگی دیکھنے کے لئے 'EMI کا حساب لگائیں' پر کلک کریں۔",
    "usingSelectedRate": "منتخب کردہ قرض کی قسم کی شرح کا استعمال کرتے ہوئے: {{rate}}%",
    "selectOrEnterRate": "اوپر دی گئی جدول سے قرض کی قسم منتخب کریں یا دستی طور پر سود کی شرح درج کریں۔",
    "calculateEMIButton": "EMI کا حساب لگائیں",
    "emiDetails": "ای ایم آئی کی تفصیلات",
    "loanRepaymentBreakdown": "قرض کی واپسی کا بریک ڈاؤن",
    "principalAmount": "اصل رقم",
    "totalInterest": "کل سود",
    "totalPayment": "کل ادائیگی"
  },
  "interestRatesPage": {
    "title": "موجودہ سود کی شرحیں",
    "loanCategory": "قرض کا زمرہ",
    "rate": "سود کی شرح (سالانہ)",
    "updatedOn": "{{date}} کو شرحیں اپ ڈیٹ کی گئیں"
  },
  "reportPage": {
    "title": "ڈیش بورڈ رپورٹ ڈاؤن لوڈ کریں",
    "generateTitle": "PDF خلاصہ تیار کریں",
    "description": "موجودہ قرض ڈیش بورڈ ڈیٹا کا PDF خلاصہ تیار کرنے اور ڈاؤن لوڈ کرنے کے لئے نیچے دیئے گئے بٹن پر کلک کریں۔",
    "infoText": "PDF میں کلیدی میٹرکس، قرض کی قسم کی سود کی شرحیں، اور بینک کے مخصوص قرض کی پیشکشیں شامل ہوں گی۔",
    "downloadButton": "PDF تیار کریں اور ڈاؤن لوڈ کریں",
    "imageAlt": "مالی رپورٹ کی ایک اسٹائلائزڈ نمائندگی",
    "imageCaption": "آپ کا جامع قرض کا ڈیٹا، خلاصہ۔"
  },
  "footer": {
    "copyRight": "© {{year}} LoanView. جملہ حقوق محفوظ ہیں۔"
  },
  "formValidation": {
    "required": "یہ فیلڈ ضروری ہے۔",
    "invalidEmail": "غلط ای میل ایڈریس۔",
    "positiveNumber": "ایک مثبت عدد ہونا چاہیے۔"
  },
  "pdf": {
    "summary": "خلاصہ",
    "dashboardMetrics": "ڈیش بورڈ میٹرکس"
  },
  "currency": {
    "inr": "INR"
  },
  "N/A": "N/A"
}
```
- src/scripts/seed-firestore.ts:
```ts
// scripts/seed-firestore.ts
import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getFirestore, collection, writeBatch, getDocs, terminate, doc } from 'firebase/firestore';
import { BANKS_DATA } from '../constants/appConstants';

// We must use `require` here for dotenv to work in a simple tsx script
// that is not part of the main Next.js bundle.
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') });

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId || firebaseConfig.apiKey.includes('your-')) {
    console.error("Firebase configuration is missing or invalid in .env.local. Seeding cannot proceed.");
    process.exit(1);
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);


async function seedFirestore() {
  console.log('Starting to seed Firestore...');
  const banksCollectionRef = collection(db, 'banks');

  try {
    // Optional: Clear existing data to prevent duplicates on re-runs
    console.log('Checking for existing data to clear...');
    const existingDocsSnapshot = await getDocs(banksCollectionRef);
    if (!existingDocsSnapshot.empty) {
      const deleteBatch = writeBatch(db);
      existingDocsSnapshot.docs.forEach(doc => {
        deleteBatch.delete(doc.ref);
      });
      await deleteBatch.commit();
      console.log('Successfully cleared existing bank data.');
    } else {
      console.log('No existing data to clear.');
    }

    // Create a new batch
    const batch = writeBatch(db);

    // Add each bank from the constant to the batch
    BANKS_DATA.forEach(bank => {
      // Using the bank's id from our constant is better for consistency
      const docRef = doc(db, 'banks', bank.id);
      const { id, ...bankData } = bank; // Exclude id from the data being set
      batch.set(docRef, bankData);
    });

    // Commit the batch
    await batch.commit();
    console.log(`Successfully seeded ${BANKS_DATA.length} banks to Firestore.`);

  } catch (error) {
    console.error('Error seeding Firestore:', error);
  }
}

seedFirestore().then(async () => {
  console.log('Seeding process finished.');
  // Terminate Firestore to allow the script to exit gracefully.
  await terminate(db);
  process.exit(0);
});
```
- src/types/index.ts:
```ts
import { z } from 'zod';

export type Language =
  | 'en'
  | 'hi'
  | 'bn'
  | 'te'
  | 'mr'
  | 'ta'
  | 'ur'
  | 'gu'
  | 'kn'
  | 'or'
  | 'ml'
  | 'pa'
  | 'as'
  | 'sa'
  | 'kok'
  | 'ne'
  | 'sd'
  | 'mai'
  | 'doi'
  | 'ks'
  | 'mni'
  | 'brx'
  | 'sat';

export interface NavItem {
  href: string;
  labelKey: string;
  icon?: React.ElementType;
}

export interface LoanMetric {
  labelKey: string;
  value: string | number;
  icon?: React.ElementType;
  currency?: string;
  percentage?: boolean;
  textClass?: string; // Optional class for text styling
}

export type LoanTypeId = 'home' | 'personal' | 'education' | 'vehicle' | 'business' | 'gold';

export type RateType = 'fixed' | 'floating';
export type BankCategory = 'Public Sector' | 'Private Sector' | 'Small Finance Bank' | 'Foreign Bank' | 'NBFC';


export interface LoanType {
  id: LoanTypeId;
  nameKey: string;
  icon?: React.ElementType;
  descriptionKey: string;
  interestRate: number; // Default/representative annual percentage
  rateType: RateType;
  minTenure: number; // In months
  maxTenure: number; // In months
  maxAmount: number; // In INR
  processingFee: number;
}

export interface LoanApplicationFormState {
  personalDetails: {
    fullName: string;
    email: string;
    phone: string;
  };
  incomeDetails: {
    monthlyIncome: number;
    employmentStatus: string;
  };
}

export interface SimpleApplicationData {
  applicationType: 'simple';
  loanType: LoanTypeId;
  personalDetails: {
    fullName: string;
    email: string;
    phone: string;
  };
  incomeDetails: {
    monthlyIncome: number;
    employmentStatus: string;
  };
  submissionDate: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ComprehensiveApplicationData {
  applicationType: 'comprehensive';
  personalDetails: {
    fullName: string;
    fatherHusbandName: string;
    dob: string;
    gender: string;
    maritalStatus: string;
    currentAddress: string;
    permanentAddress: string;
    phone: string;
    email: string;
    idNumber: string;
  };
  employmentIncome: {
    occupation: string;
    employerName: string;
    monthlyIncome: string;
    additionalIncome: string;
  };
  financialPosition: {
    assets: string;
    liabilities: string;
    netWorth: string;
  };
  bankDetails: {
    bankNameBranch: string;
    accountNumber: string;
    accountType: string;
    avgBalance: string;
  };
  loanRequirement: {
    purpose: string;
    amount: string;
    repaymentPeriod: string;
    loanType: LoanTypeId;
  };
  creditworthiness: {
    creditScore: string;
    collateral: string;
    guarantor: string;
  };
  govSchemes: {
    eligibleSchemes: string;
  };
  submissionDate: string;
  status: 'pending' | 'approved' | 'rejected';
}


export interface BankLoanProduct {
  loanTypeId: LoanTypeId; 
  interestRate: number; // Bank-specific interest rate
  rateType: RateType;
  processingFee: number; // In INR
}

export interface Bank {
  id: string;
  name: string; 
  logoUrl?: string; 
  bankCategory: BankCategory;
  loanProducts: BankLoanProduct[];
}

export interface FilteredBankLoanProduct extends BankLoanProduct {
  bankId: string;
  bankName: string;
  bankLogoUrl?: string;
  bankCategory: BankCategory;
  loanTypeNameKey: string;
  loanTypeDescriptionKey: string;
  loanTypeIcon?: React.ElementType;
  minTenure: number;
  maxTenure: number;
  maxAmount: number;
}

export interface KeyRateStat {
    labelKey: string;
    value: string;
    icon?: React.ElementType;
    descriptionKey?: string;
}

// AI Loan Advisor Types
export const LoanAdviceSchema = z.object({
  suggestion: z.string().describe("A concise suggestion for the most suitable loan type(s) and why."),
  thingsToConsider: z.array(z.string()).describe("A list of important factors or next steps the user should consider."),
});
export type LoanAdvice = z.infer<typeof LoanAdviceSchema>;

export type WithId<T> = T & { id: string };
```
- src/types/jspdf-extensions.d.ts:
```ts
// src/types/jspdf-extensions.d.ts
import 'jspdf';

declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
    lastAutoTable: { // Add this if you use it, like in the example: doc.autoTable.previous.finalY
        finalY?: number;
        // Add other properties you might access from lastAutoTable if needed
    };
    // It seems the property is actually 'previous' based on some versions/docs
    // If you use doc.autoTable.previous.finalY
    autoTablePrevious?: {
        finalY?: number;
    };
    // More commonly used as doc.lastAutoTable.finalY, so the above 'lastAutoTable' is likely more correct
    // For safety, or if versions differ, you might need to check specific jspdf-autotable version docs.
    // The (doc as any).lastAutoTable.finalY approach bypasses this, but typed is better.
    // For recent jspdf-autotable, it might be on the doc object itself: doc.lastAutoTable.finalY
  }
}
```
- tailwind.config.ts:
```ts
import type { Config } from "tailwindcss";

export default {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```
- tsconfig.json:
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```
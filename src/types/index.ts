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
export type BankCategory = 'Public Sector' | 'Private Sector' | 'Small Finance Bank' | 'Payment Bank' | 'NBFC' | 'Foreign Bank';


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
  typicalProcessingFeeKey?: string; // Translation key for processing fee info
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
  loanType: string;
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
  userId: string;
}

export interface DetailedApplicationData {
  applicationType: 'detailed';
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
    photo: string;
    idNumber: string;
  };
  employmentIncome: {
    occupation: string;
    employerName: string;
    monthlyIncome: string;
    additionalIncome: string;
    proofOfIncome: string;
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
    statementAttached: string;
  };
  loanRequirement: {
    purpose: string;
    amount: string;
    repaymentPeriod: string;
    loanType: string;
  };
  creditworthiness: {
    creditScore: string;
    collateral: string;
    guarantor: string;
  };
  govSchemes: {
    eligibleSchemes: string;
  };
  verification: {
    borrowerSignature: string;
    communityVerification: string;
    bankOfficerVerification: string;
  };
  submissionDate: string;
  status: 'pending' | 'approved' | 'rejected';
  userId: string;
}


export interface BankLoanProduct {
  loanTypeId: LoanTypeId; 
  interestRate: number; // Bank-specific interest rate
  rateType: RateType;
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
  typicalProcessingFeeKey?: string;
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

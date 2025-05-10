export type Language =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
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
}

export interface LoanType {
  id: string;
  nameKey: string;
  icon?: React.ElementType;
  descriptionKey: string;
  interestRate: number; // Annual percentage - general market rate
  minTenure: number; // In months
  maxTenure: number; // In months
  maxAmount: number;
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
  documents: {
    idProof: File | null;
    addressProof: File | null;
  };
}

export interface BankLoanProduct {
  loanTypeId: string; // Corresponds to LoanType.id
  interestRate: number; // Bank-specific interest rate
  // Add other bank-specific details if needed, e.g., specialOffersKey: string
}

export interface Bank {
  id: string;
  name: string; // Bank's actual name, not a translation key unless necessary
  logoUrl?: string; // Optional URL for bank logo
  loanProducts: BankLoanProduct[];
}

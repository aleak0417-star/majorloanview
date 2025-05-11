
import type { Language, NavItem, LoanMetric, LoanType, Bank } from '@/types';
import { Home, User, GraduationCap, Car, Landmark, Percent, FileText, GitCompareArrows, HandCoins, FileDown, BadgeIndianRupee } from 'lucide-react';

export const APP_NAME_KEY = "appName";

export const SUPPORTED_LANGUAGES: { code: Language; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'hi', name: 'Hindi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'te', name: 'Telugu' },
  { code: 'mr', name: 'Marathi' },
  { code: 'ta', name: 'Tamil' },
  { code: 'ur', name: 'Urdu' },
  { code: 'gu', name: 'Gujarati' },
  { code: 'kn', name: 'Kannada' },
  { code: 'or', name: 'Odia' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'pa', name: 'Punjabi' },
  { code: 'as', name: 'Assamese' },
  { code: 'sa', name: 'Sanskrit' },
  { code: 'kok', name: 'Konkani' },
  { code: 'ne', name: 'Nepali' },
  { code: 'sd', name: 'Sindhi' },
  { code: 'mai', name: 'Maithili' },
  { code: 'doi', name: 'Dogri' },
  { code: 'ks', name: 'Kashmiri' },
  { code: 'mni', name: 'Manipuri' },
  { code: 'brx', name: 'Bodo' },
  { code: 'sat', name: 'Santali' },
];

export const DEFAULT_LANGUAGE: Language = 'en';

export const NAV_ITEMS: NavItem[] = [
  { href: '/', labelKey: 'nav.dashboard', icon: Landmark },
  { href: '/apply', labelKey: 'nav.applyLoan', icon: FileText },
  { href: '/compare', labelKey: 'nav.compareLoans', icon: GitCompareArrows },
  { href: '/rates', labelKey: 'nav.interestRates', icon: HandCoins },
  { href: '/report', labelKey: 'nav.downloadReport', icon: FileDown },
];

export const DASHBOARD_METRICS: LoanMetric[] = [
  { labelKey: 'dashboard.totalLoans', value: 1250, icon: Landmark },
  { labelKey: 'dashboard.avgLoanSize', value: 500000, icon: BadgeIndianRupee, currency: 'INR' },
  { labelKey: 'dashboard.approvalRate', value: 75, icon: Percent, percentage: true },
];

export const LOAN_TYPES: LoanType[] = [
  { 
    id: 'home', 
    nameKey: 'loanTypes.home.name', 
    icon: Home, 
    descriptionKey: 'loanTypes.home.description',
    interestRate: 8.5, // Adjusted for typical INR market
    minTenure: 60, 
    maxTenure: 360, 
    maxAmount: 7500000 // Approx 75 Lakhs INR
  },
  { 
    id: 'personal', 
    nameKey: 'loanTypes.personal.name', 
    icon: User, 
    descriptionKey: 'loanTypes.personal.description',
    interestRate: 11.2, // Adjusted
    minTenure: 12, 
    maxTenure: 60, 
    maxAmount: 1000000 // Approx 10 Lakhs INR
  },
  { 
    id: 'education', 
    nameKey: 'loanTypes.education.name', 
    icon: GraduationCap, 
    descriptionKey: 'loanTypes.education.description',
    interestRate: 9.0, // Adjusted
    minTenure: 24, 
    maxTenure: 180, 
    maxAmount: 4000000 // Approx 40 Lakhs INR
  },
  { 
    id: 'vehicle', 
    nameKey: 'loanTypes.vehicle.name', 
    icon: Car, 
    descriptionKey: 'loanTypes.vehicle.description',
    interestRate: 9.5, // Adjusted
    minTenure: 12, 
    maxTenure: 84, 
    maxAmount: 2000000 // Approx 20 Lakhs INR
  },
];

export const BANKS_DATA: Bank[] = [
  {
    id: 'prime_financial_corp',
    name: 'Prime Financial Corp.', // Kept as example of non-Indian bank
    loanProducts: [
      { loanTypeId: 'home', interestRate: 6.15 },
      { loanTypeId: 'personal', interestRate: 9.75 },
      { loanTypeId: 'vehicle', interestRate: 7.05 },
    ]
  },
  {
    id: 'heritage_savings_bank',
    name: 'Heritage Savings Bank', // Kept as example of non-Indian bank
    logoUrl: 'https://picsum.photos/seed/heritagebank/40/40', 
    loanProducts: [
      { loanTypeId: 'home', interestRate: 6.00 },
      { loanTypeId: 'education', interestRate: 7.80 },
      { loanTypeId: 'personal', interestRate: 10.10 },
    ]
  },
  {
    id: 'apex_credit_union',
    name: 'Apex Credit Union', // Kept as example of non-Indian bank
    loanProducts: [
      { loanTypeId: 'personal', interestRate: 9.50 },
      { loanTypeId: 'vehicle', interestRate: 6.90 },
      { loanTypeId: 'education', interestRate: 7.95 },
    ]
  },
  {
    id: 'summit_lending_group',
    name: 'Summit Lending Group', // Kept as example of non-Indian bank
    logoUrl: 'https://picsum.photos/seed/summitlending/40/40',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 6.30 },
      { loanTypeId: 'vehicle', interestRate: 7.25 },
    ]
  },
  {
    id: 'national_bank_india',
    name: 'National Bank of India', 
    logoUrl: 'https://picsum.photos/seed/indianbank/40/40',
    loanProducts: [
      { loanTypeId: 'home', interestRate: 8.75 },
      { loanTypeId: 'personal', interestRate: 11.50 },
      { loanTypeId: 'vehicle', interestRate: 9.85 },
      { loanTypeId: 'education', interestRate: 10.20 },
    ]
  }
];


export const SAMPLE_LOAN_DATA_FOR_AI = JSON.stringify({
  total_applications: 1000,
  approved_applications: 750,
  rejected_applications: 250,
  average_loan_amount: 500000, // This is interpreted as INR by the dashboard components
  loan_purposes: {
    home_improvement: 300,
    debt_consolidation: 250,
    vehicle_purchase: 200,
    education: 150,
    other: 100,
  },
  demographics: {
    age_group: {
      "25-34": 400,
      "35-44": 300,
      "45-54": 200,
      "55+": 100,
    },
    income_level: {
      low: 200,
      medium: 500,
      high: 300,
    },
  },
});


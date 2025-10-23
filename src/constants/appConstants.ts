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

// src/app/report/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateLoanReportPdf } from '@/lib/pdfUtils';
import { FileDown, DownloadCloud } from 'lucide-react';
import Image from 'next/image';

// Default sample data to be used if nothing is in localStorage
const defaultSampleLoanData = {
  loanAmount: 500000,
  interestRate: 8.5,
  loanTenureMonths: 60,
  startDate: new Date(),
  borrowerName: 'Anjali Sharma',
  loanAccountNumber: 'HL-2024-84321',
  collateral: 'pdf.sampleData.collateralProperty',
  fatherHusbandName: "Rajesh Sharma",
  dob: "1990-05-15",
  gender: "Female",
  maritalStatus: "Married",
  currentAddress: "123, Green Avenue, Bengaluru, KA 560001",
  permanentAddress: "456, Old City Road, Mysuru, KA 570004",
  phone: "+91-9876543210",
  email: "anjali.sharma@example.com",
  aadhaarNumber: "1234-5678-9012",
  occupation: "Software Engineer",
  employerName: "Tech Solutions Pvt. Ltd.",
  monthlyIncome: 85000,
  assets: "House, Savings in Bank",
  liabilities: "Credit Card Debt",
  bankNameBranch: "ICICI Bank, Koramangala",
  accountNumber: "xxxx-xxxx-1234",
  loanPurpose: "Home Renovation",
};


export default function ReportPage() {
  const i18n = useI18n();
  const { t } = i18n;
  const [isDataCalculated, setIsDataCalculated] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('loanReportData');
    setIsDataCalculated(!!savedData);
  }, []);

  const handleDownloadPdf = () => {
    const savedData = localStorage.getItem('loanReportData');
    let reportData;

    if (savedData) {
      const parsedData = JSON.parse(savedData);
      reportData = {
        ...defaultSampleLoanData, // Use sample for details not in the calculator
        loanAmount: parsedData.loanAmount,
        interestRate: parsedData.interestRate,
        loanTenureMonths: parsedData.loanTenureMonths,
        startDate: new Date(), // Use current date for report generation
        collateral: t('reportPage.collateralCalculated'),
        borrowerName: t('reportPage.borrowerNameCalculated'),
        loanAccountNumber: `CALC-${new Date().getTime()}`
      };
    } else {
      // If no calculated data, use the default sample data, ensuring collateral is translated
      reportData = {
        ...defaultSampleLoanData,
        collateral: t(defaultSampleLoanData.collateral)
      };
    }
    
    generateLoanReportPdf(i18n, reportData);
  };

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
            {isDataCalculated 
              ? t('reportPage.description_v2_calculated')
              : t('reportPage.description_v2')
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-12">
          <DownloadCloud className="h-24 w-24 text-primary opacity-75" />
          <p className="text-center text-muted-foreground">
             {isDataCalculated 
              ? t('reportPage.infoText_v2_calculated')
              : t('reportPage.infoText_v2')
            }
          </p>
          <Button onClick={handleDownloadPdf} size="lg" className="shadow-md hover:shadow-lg transition-shadow">
            <DownloadCloud className="mr-2 h-5 w-5" />
             {isDataCalculated 
              ? t('reportPage.downloadButton_v2_calculated')
              : t('reportPage.downloadButton_v2')
            }
          </Button>
        </CardContent>
      </Card>
       <div className="mt-12 flex flex-col items-center">
            <Image
                src="https://placehold.co/600x300.png"
                alt={t('reportPage.imageAlt')}
                width={600}
                height={300}
                className="rounded-lg shadow-lg"
                data-ai-hint="financial report"
            />
            <p className="mt-4 text-sm text-muted-foreground italic">
                {t('reportPage.imageCaption')}
            </p>
        </div>
    </div>
  );
}


import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/contexts/I18nContext';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import ClientOnly from '@/components/shared/ClientOnly';
import { ClientLayout } from '@/components/layout/ClientLayout';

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
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          geistSans.variable,
          geistMono.variable
        )}
        suppressHydrationWarning={true}
      >
        <I18nProvider>
          <ClientOnly>
            <ClientLayout>
              {children}
            </ClientLayout>
          </ClientOnly>
          <Toaster />
        </I18nProvider>
      </body>
    </html>
  );
}

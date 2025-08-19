
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/contexts/I18nContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import ClientOnly from '@/components/shared/ClientOnly';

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
            </ClientOnly>
          <Toaster />
        </I18nProvider>
      </body>
    </html>
  );
}

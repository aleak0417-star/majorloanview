
// src/components/layout/Header.tsx
"use client";

import Link from 'next/link';
import { APP_NAME_KEY } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { useTheme } from '@/hooks/useTheme';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Building, Sun, Moon, HelpCircle } from 'lucide-react'; // Added HelpCircle for placeholder
import { useState, useEffect } from 'react';

export function Header() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center">
        <div className="flex items-center gap-2 mr-auto">
          <SidebarTrigger className="md:hidden -ml-2" /> 
          {/* App Name/Logo for mobile, shown when sidebar might be hidden or overlayed */}
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-primary md:hidden">
             <Building className="h-6 w-6" />
             <span>{t(APP_NAME_KEY)}</span>
          </Link>
        </div>

        <div className="flex items-center space-x-2">
          <LanguageSelector />
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            aria-label={mounted ? t(theme === 'dark' ? 'dashboard.themeToggle.light' : 'dashboard.themeToggle.dark') : t('dashboard.themeToggle.toggle')}
            disabled={!mounted}
          >
            {mounted ? (
              theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />
            ) : (
              <HelpCircle className="h-5 w-5 text-muted-foreground" /> // Placeholder icon
            )}
          </Button>
          <SidebarTrigger className="hidden md:flex" />
        </div>
      </div>
    </header>
  );
}


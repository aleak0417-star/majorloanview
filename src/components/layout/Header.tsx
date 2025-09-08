// src/components/layout/Header.tsx
"use client";

import Link from 'next/link';
import { APP_NAME_KEY } from '@/constants/appConstants';
import { useI18n } from '@/hooks/useI18n';
import { useTheme } from '@/hooks/useTheme';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Building, Sun, Moon, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export function Header() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({ title: "Logged out successfully!" });
    } catch (error: any) {
      toast({ title: "Logout Error", description: error.message, variant: "destructive" });
    }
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

          {user ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{user.email}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <Button asChild variant="outline">
              <Link href="/login">Login</Link>
            </Button>
          )}


          <SidebarTrigger className="hidden md:flex" />
        </div>
      </div>
    </header>
  );
}

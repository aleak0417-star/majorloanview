// src/app/profile/page.tsx
"use client";

import { useAuth } from '@/contexts/AuthContext';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Loader2, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const { t } = useI18n();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const userInitial = user.email ? user.email.charAt(0).toUpperCase() : '?';

  return (
    <div className="space-y-8">
       <div className="flex items-center gap-2">
        <User className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t('auth.profile.title')}
        </h1>
      </div>

      <Card className="w-full max-w-lg mx-auto shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-2xl">{userInitial}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{t('auth.profile.userProfile')}</CardTitle>
              <CardDescription>{t('auth.profile.detailsBelow')}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">{t('auth.emailLabel')}</span>
            <p className="font-medium">{user.email}</p>
          </div>
           <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">{t('auth.profile.uid')}</span>
            <p className="font-mono text-xs">{user.uid}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

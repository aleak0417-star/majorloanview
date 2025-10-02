// src/components/dashboard/RecentApplications.tsx
"use client";

import { useMemo } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { SimpleApplicationData, DetailedApplicationData, WithId } from '@/types';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, List, Badge } from 'lucide-react';

type AnyApplicationData = SimpleApplicationData | DetailedApplicationData;

export function RecentApplications() {
    const { t, formatDate } = useI18n();
    const { user } = useUser();
    const db = useFirestore();

    const recentApplicationsQuery = useMemoFirebase(() => {
        if (!db || !user) return null;
        return query(
            collection(db, 'users', user.uid, 'loanApplications'),
            orderBy('submissionDate', 'desc'),
            limit(3)
        );
    }, [db, user]);

    const { data: recentApplications, isLoading, error } = useCollection<AnyApplicationData>(recentApplicationsQuery);

    const getLoanTypeName = (app: AnyApplicationData): string => {
        let loanIdentifier: string | undefined;

        if (app.applicationType === 'simple') {
            loanIdentifier = app.loanType;
        } else if (app.applicationType === 'detailed') {
            loanIdentifier = app.loanRequirement?.loanType;
        }

        if (!loanIdentifier) return t('dashboard.unknownLoanType');

        // Robustly find the loan type by checking ID and translated name
        const loanType = LOAN_TYPES.find(lt => 
            lt.id.toLowerCase() === loanIdentifier?.toLowerCase() || 
            t(lt.nameKey).toLowerCase() === loanIdentifier?.toLowerCase()
        );

        return loanType ? t(loanType.nameKey) : loanIdentifier;
    };

    const getApplicantName = (app: AnyApplicationData): string => {
        // Safely access fullName with optional chaining and provide a fallback
        return app?.personalDetails?.fullName || t('dashboard.unnamedApplication');
    };

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <List className="h-6 w-6 text-primary" />
                    <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
                </div>
                <CardDescription>{t('dashboard.recentActivityDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="flex justify-center items-center h-24">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    </div>
                )}

                {error && <p className="text-sm text-destructive">{t('dashboard.recentActivityError')}</p>}

                {!isLoading && (!recentApplications || recentApplications.length === 0) && (
                    <p className="text-sm text-muted-foreground">{t('dashboard.noRecentActivity')}</p>
                )}

                {recentApplications && recentApplications.length > 0 && (
                    <ul className="space-y-4">
                        {recentApplications.map(app => (
                            <li key={app.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                                <div className="space-y-1">
                                    <p className="font-medium text-foreground">{getApplicantName(app)}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {getLoanTypeName(app)} - {app.submissionDate ? formatDate(new Date(app.submissionDate), { day: '2-digit', month: 'short', year: 'numeric' }) : ''}
                                    </p>
                                </div>
                                {app.status && <Badge variant={app.status === 'approved' ? 'default' : 'secondary'} className="capitalize">{t(`applicationStatus.${app.status}`, { defaultValue: app.status })}</Badge>}
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}

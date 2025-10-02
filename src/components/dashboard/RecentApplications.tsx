// src/components/dashboard/RecentApplications.tsx
"use client";

import { useI18n } from '@/hooks/useI18n';
import { LOAN_TYPES } from '@/constants/appConstants';
import type { SimpleApplicationData, DetailedApplicationData, LoanType, WithId } from '@/types';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, List, Badge, FileText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
        const loanIdentifier = app.applicationType === 'simple' ? app.loanType : app.loanRequirement?.loanType;

        if (!loanIdentifier) return t('dashboard.unknownLoanType');

        const loanType = LOAN_TYPES.find(lt =>
            lt.id.toLowerCase() === loanIdentifier.toLowerCase() ||
            t(lt.nameKey).toLowerCase() === loanIdentifier.toLowerCase()
        );

        return loanType ? t(loanType.nameKey) : loanIdentifier;
    };

    const getApplicantName = (app: AnyApplicationData): string => {
        return app.personalDetails?.fullName || t('dashboard.unnamedApplication');
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center h-40">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            );
        }

        if (error) {
            return <p className="text-sm text-destructive text-center h-40 flex items-center justify-center">{t('dashboard.recentActivityError')}</p>;
        }

        if (!recentApplications || recentApplications.length === 0) {
            return (
                <div className="text-center py-8">
                    <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-2 text-sm font-medium text-foreground">{t('dashboard.noRecentActivityTitle')}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t('dashboard.noRecentActivity')}</p>
                    <Button asChild variant="link" className="mt-4">
                        <Link href="/apply">{t('nav.applyLoan')}</Link>
                    </Button>
                </div>
            );
        }

        return (
            <ul className="space-y-4">
                {(recentApplications as WithId<AnyApplicationData>[]).map(app => (
                    <li key={app.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors">
                        <div className="space-y-1">
                            <p className="font-medium text-foreground truncate" title={getApplicantName(app)}>{getApplicantName(app)}</p>
                            <p className="text-xs text-muted-foreground">
                                {getLoanTypeName(app)} - {app.submissionDate ? formatDate(new Date(app.submissionDate), { day: '2-digit', month: 'short', year: 'numeric' }) : ''}
                            </p>
                        </div>
                        {app.status && <Badge variant={app.status === 'approved' ? 'default' : 'secondary'} className="capitalize shrink-0">{t(`applicationStatus.${app.status}`, { defaultValue: app.status })}</Badge>}
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <Card className="shadow-lg h-full">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <List className="h-6 w-6 text-primary" />
                    <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
                </div>
                <CardDescription>{t('dashboard.recentActivityDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
                {renderContent()}
            </CardContent>
        </Card>
    );
}

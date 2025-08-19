// src/components/dashboard/AiLoanAdvisor.tsx
"use client";

import { useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { getLoanAdvice, type LoanAdvice } from '@/ai/flows/loanSuggesterFlow';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles, Lightbulb, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function AiLoanAdvisor() {
    const { t } = useI18n();
    const [demographic, setDemographic] = useState('');
    const [advice, setAdvice] = useState<LoanAdvice | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetAdvice = async () => {
        if (!demographic.trim()) return;

        setIsLoading(true);
        setError(null);
        setAdvice(null);

        try {
            const result = await getLoanAdvice(demographic);
            setAdvice(result);
        } catch (err) {
            console.error("Error getting AI advice:", err);
            setError(t('dashboard.aiAdvisor.error'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <CardTitle>{t('dashboard.aiAdvisor.title')}</CardTitle>
                </div>
                <CardDescription>{t('dashboard.aiAdvisor.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="demographic-input">{t('dashboard.aiAdvisor.demographicLabel')}</Label>
                    <Textarea
                        id="demographic-input"
                        placeholder={t('dashboard.aiAdvisor.demographicPlaceholder')}
                        value={demographic}
                        onChange={(e) => setDemographic(e.target.value)}
                        className="min-h-[100px]"
                        disabled={isLoading}
                    />
                </div>
                <Button onClick={handleGetAdvice} disabled={isLoading || !demographic.trim()}>
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            {t('dashboard.aiAdvisor.loading')}
                        </>
                    ) : (
                        <>
                             <Sparkles className="mr-2 h-4 w-4" />
                            {t('dashboard.aiAdvisor.getAdviceButton')}
                        </>
                    )}
                </Button>

                {error && (
                     <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>{t('dashboard.aiAdvisor.errorTitle')}</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                
                {advice && (
                    <div className="space-y-4 pt-4 border-t animate-in fade-in-50 duration-500">
                        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                           <Lightbulb className="h-5 w-5 text-primary" />
                           {t('dashboard.aiAdvisor.recommendationTitle')}
                        </h3>
                        
                        <Alert>
                            <Sparkles className="h-4 w-4" />
                            <AlertTitle>{t('dashboard.aiAdvisor.suggestionTitle')}</AlertTitle>
                            <AlertDescription>
                                <p className="whitespace-pre-wrap">{advice.suggestion}</p>
                            </AlertDescription>
                        </Alert>
                        
                        <Alert>
                           <AlertTriangle className="h-4 w-4" />
                           <AlertTitle>{t('dashboard.aiAdvisor.considerationsTitle')}</AlertTitle>
                           <AlertDescription>
                               <ul className="list-disc pl-5 space-y-1 mt-2">
                                  {advice.thingsToConsider.map((item, index) => (
                                      <li key={index}>{item}</li>
                                  ))}
                               </ul>
                           </AlertDescription>
                        </Alert>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

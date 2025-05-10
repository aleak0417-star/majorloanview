// src/components/dashboard/AISuggestions.tsx
"use client";

import { useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { suggestVisualizations, type SuggestVisualizationsInput, type SuggestVisualizationsOutput } from '@/ai/flows/suggest-visualizations';
import { SAMPLE_LOAN_DATA_FOR_AI } from '@/constants/appConstants';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Wand2 } from 'lucide-react';

export function AISuggestions() {
  const { t, language } = useI18n();
  const [demographic, setDemographic] = useState('');
  const [suggestions, setSuggestions] = useState<SuggestVisualizationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuggestions(null);

    const input: SuggestVisualizationsInput = {
      language: language,
      demographic: demographic,
      loanData: SAMPLE_LOAN_DATA_FOR_AI,
    };

    try {
      const result = await suggestVisualizations(input);
      setSuggestions(result);
    } catch (err) {
      console.error("Error fetching AI suggestions:", err);
      setError(t('dashboard.aiSuggestions.errorSuggestions'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg col-span-1 md:col-span-2">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Wand2 className="h-6 w-6 text-primary" />
          <CardTitle>{t('dashboard.aiSuggestions.title')}</CardTitle>
        </div>
        <CardDescription>{t('dashboard.aiSuggestions.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="demographic" className="text-sm font-medium">
              {t('dashboard.aiSuggestions.demographicLabel')}
            </Label>
            <Input
              id="demographic"
              type="text"
              value={demographic}
              onChange={(e) => setDemographic(e.target.value)}
              placeholder={t('dashboard.aiSuggestions.demographicPlaceholder')}
              className="mt-1"
              disabled={isLoading}
            />
          </div>
          <Button type="submit" disabled={isLoading || !demographic.trim()} className="w-full sm:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('dashboard.aiSuggestions.loadingSuggestions')}
              </>
            ) : (
              t('dashboard.aiSuggestions.getSuggestions')
            )}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {suggestions && (
          <div className="space-y-4 w-full rounded-md border p-4 bg-secondary/50">
            <div>
              <h4 className="font-semibold text-foreground">{t('dashboard.aiSuggestions.visualizationSuggestion')}</h4>
              <p className="text-sm text-muted-foreground">{suggestions.visualizationSuggestion}</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{t('dashboard.aiSuggestions.interpretationSuggestion')}</h4>
              <p className="text-sm text-muted-foreground">{suggestions.interpretationSuggestion}</p>
            </div>
          </div>
        )}
        {!isLoading && !suggestions && !error && (
          <p className="text-sm text-muted-foreground">{t('dashboard.aiSuggestions.noSuggestions')}</p>
        )}
      </CardFooter>
    </Card>
  );
}

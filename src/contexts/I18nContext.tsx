// src/contexts/I18nContext.tsx
"use client";

import type { Language } from '@/types';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '@/constants/appConstants';
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';

// Statically import all translations
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import bn from '@/locales/bn.json';
import te from '@/locales/te.json';
import mr from '@/locales/mr.json';
import ta from '@/locales/ta.json';
import ur from '@/locales/ur.json';
import gu from '@/locales/gu.json';
import kn from '@/locales/kn.json';
import or from '@/locales/or.json';
import ml from '@/locales/ml.json';
import pa from '@/locales/pa.json';
import as from '@/locales/as.json';
import sa from '@/locales/sa.json';
import kok from '@/locales/kok.json';
import ne from '@/locales/ne.json';
import sd from '@/locales/sd.json';
import mai from '@/locales/mai.json';
import doi from '@/locales/doi.json';
import ks from '@/locales/ks.json';
import mni from '@/locales/mni.json';
import brx from '@/locales/brx.json';
import sat from '@/locales/sat.json';


interface Translations {
  [key: string]: string | Translations;
}

const allTranslations: Record<Language, Translations> = {
  en, hi, bn, te, mr, ta, ur, gu, kn, or, ml, pa, as, sa, kok, ne, sd, mai, doi, ks, mni, brx, sat
};


export interface I18nContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, substitutions?: Record<string, string | number>) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatDate: (date: Date | number, options?: Intl.DateTimeFormatOptions) => string;
}

export const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);
  const [translations, setTranslations] = useState<Translations>(allTranslations[DEFAULT_LANGUAGE]);

  useEffect(() => {
    const desiredTranslations = allTranslations[language] || allTranslations[DEFAULT_LANGUAGE];
    setTranslations(desiredTranslations);
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    if (SUPPORTED_LANGUAGES.find(l => l.code === lang)) {
      setLanguageState(lang);
      if (typeof window !== "undefined") {
        localStorage.setItem('loanview-language', lang);
      }
    } else {
      console.warn(`Unsupported language: ${lang}. Falling back to ${DEFAULT_LANGUAGE}.`);
      setLanguageState(DEFAULT_LANGUAGE);
       if (typeof window !== "undefined") {
        localStorage.setItem('loanview-language', DEFAULT_LANGUAGE);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedLang = localStorage.getItem('loanview-language') as Language | null;
      if (storedLang && SUPPORTED_LANGUAGES.find(l => l.code === storedLang)) {
        setLanguageState(storedLang);
      }
    }
  }, []);


  const t = useCallback((key: string, substitutions?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let text: string | Translations | undefined = translations;

    for (const k of keys) {
      if (text && typeof text === 'object' && k in text) {
        text = text[k];
      } else {
        text = undefined;
        break;
      }
    }

    if (typeof text !== 'string') {
      // console.warn(`Translation key "${key}" not found for language "${language}".`);
      return key; // Return the key itself if not found
    }

    if (substitutions) {
      return Object.entries(substitutions).reduce((acc, [subKey, subValue]) => {
        return acc.replace(new RegExp(`{{${subKey}}}`, 'g'), String(subValue));
      }, text as string);
    }
    
    return text as string;
  }, [translations, language]);

  const formatNumber = useCallback((value: number, options?: Intl.NumberFormatOptions): string => {
    return new Intl.NumberFormat(language, options).format(value);
  }, [language]);

  const formatDate = useCallback((date: Date | number, options?: Intl.DateTimeFormatOptions): string => {
    const defaultOptions: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...options,
    };
    return new Intl.DateTimeFormat(language, defaultOptions).format(date);
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, formatNumber, formatDate }}>
      {children}
    </I18nContext.Provider>
  );
};

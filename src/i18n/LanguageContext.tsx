import React, { createContext, useContext, useEffect, useState } from 'react';
import { AssessmentDefinition } from '../types/assessment';
import { LanguageCode, SUPPORTED_LANGUAGES, UITranslations } from './types';
import { UI_TRANSLATIONS } from './translations';
import { ASSESSMENT_META_TRANSLATIONS } from './assessmentMeta';
import { QUESTION_TRANSLATIONS } from './questionTranslations';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: UITranslations;
  isRtl: boolean;
  getAssessmentTitle: (assessment: AssessmentDefinition) => string;
  getAssessmentSubtitle: (assessment: AssessmentDefinition) => string;
  getQuestionText: (assessmentId: string, questionId: string, fallback: string) => string;
  hasTranslatedQuestions: (assessmentId: string) => boolean;
  getScaleOptionLabel: (scaleId: string, index: number, fallback: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Strictly ephemeral in-memory language selection — zero localStorage or cookies
  const [language, setLanguage] = useState<LanguageCode>('en');

  const meta = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  const isRtl = meta.dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = meta.dir;
  }, [language, meta.dir]);

  const t = UI_TRANSLATIONS[language];

  const getAssessmentTitle = (assessment: AssessmentDefinition) => {
    return ASSESSMENT_META_TRANSLATIONS[language]?.[assessment.id]?.title ?? assessment.title;
  };

  const getAssessmentSubtitle = (assessment: AssessmentDefinition) => {
    return ASSESSMENT_META_TRANSLATIONS[language]?.[assessment.id]?.subtitle ?? assessment.subtitle;
  };

  const getQuestionText = (assessmentId: string, questionId: string, fallback: string) => {
    if (language === 'en') return fallback;
    return QUESTION_TRANSLATIONS[language]?.[assessmentId]?.[questionId] ?? fallback;
  };

  const hasTranslatedQuestions = (assessmentId: string) => {
    if (language === 'en') return true;
    return Boolean(QUESTION_TRANSLATIONS[language]?.[assessmentId]);
  };

  const getScaleOptionLabel = (firstOptionLabel: string, index: number, fallback: string) => {
    if (language === 'en') return fallback;
    if (firstOptionLabel === 'Strongly Disagree') return t.scales.agree[index] ?? fallback;
    if (firstOptionLabel === 'Strongly Dislike') return t.scales.interest[index] ?? fallback;
    if (firstOptionLabel === 'Never') return t.scales.frequency[index] ?? fallback;
    if (firstOptionLabel === 'Not Like Me') return t.scales.trueMe[index] ?? fallback;
    return fallback;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRtl,
        getAssessmentTitle,
        getAssessmentSubtitle,
        getQuestionText,
        hasTranslatedQuestions,
        getScaleOptionLabel,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

import React from 'react';
import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES, LanguageCode } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="inline-flex items-center gap-1.5 text-xs text-[#4B5653] shrink-0">
      <Globe className="w-3.5 h-3.5 text-[#687470] shrink-0" aria-hidden="true" />
      {!compact && <span className="sr-only">{t.languageLabel}</span>}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as LanguageCode)}
        aria-label={t.languageLabel}
        className="bg-transparent border border-[#DAE0DD] rounded-md px-2 py-1.5 text-xs font-medium text-[#141B19] hover:border-[#184E43]/60 focus:border-[#184E43] focus:outline-none cursor-pointer"
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
};

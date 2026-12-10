import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  SupportedLanguage,
  AccentColorKey,
  FontSizeScaleKey,
  Translations,
  TRANSLATIONS,
  ACCENT_PALETTES,
} from './localization';

interface ThemeLocalizationContextType {
  language: SupportedLanguage;
  accent: AccentColorKey;
  fontSize: FontSizeScaleKey;
  t: Translations;
  palette: typeof ACCENT_PALETTES['cyan'];
  setLanguage: (lang: SupportedLanguage) => void;
  setAccent: (accent: AccentColorKey) => void;
  setFontSize: (size: FontSizeScaleKey) => void;
}

const ThemeLocalizationContext = createContext<ThemeLocalizationContextType | undefined>(undefined);

export const ThemeLocalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [accent, setAccent] = useState<AccentColorKey>('cyan');
  const [fontSize, setFontSize] = useState<FontSizeScaleKey>('medium');

  const t = TRANSLATIONS[language];
  const palette = ACCENT_PALETTES[accent];

  return (
    <ThemeLocalizationContext.Provider
      value={{
        language,
        accent,
        fontSize,
        t,
        palette,
        setLanguage,
        setAccent,
        setFontSize,
      }}
    >
      {children}
    </ThemeLocalizationContext.Provider>
  );
};

export const useAppTheme = (): ThemeLocalizationContextType => {
  const context = useContext(ThemeLocalizationContext);
  if (!context) {
    throw new Error('useAppTheme must be used within a ThemeLocalizationProvider');
  }
  return context;
};

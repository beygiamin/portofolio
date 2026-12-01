import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import enCommon from './locales/en/common.json'
import enPortfolio from './locales/en/portfolio.json'
import faCommon from './locales/fa/common.json'
import faPortfolio from './locales/fa/portfolio.json'

const resources = {
  en: { common: enCommon, portfolio: enPortfolio },
  fa: { common: faCommon, portfolio: faPortfolio },
} as const

export const supportedLanguages = ['en', 'fa'] as const
export type SupportedLanguage = (typeof supportedLanguages)[number]

export function isSupportedLanguage(language: string): language is SupportedLanguage {
  return supportedLanguages.some((supportedLanguage) => supportedLanguage === language)
}

function updateDocumentLanguage(language: string) {
  const resolvedLanguage = isSupportedLanguage(language) ? language : 'en'
  document.documentElement.lang = resolvedLanguage
  document.documentElement.dir = resolvedLanguage === 'fa' ? 'rtl' : 'ltr'
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: [...supportedLanguages],
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'portfolio'],
    load: 'languageOnly',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'system-disturber:language:v1',
    },
    react: { useSuspense: false },
  })

i18n.on('languageChanged', (language) => updateDocumentLanguage(language))
updateDocumentLanguage(i18n.resolvedLanguage ?? i18n.language)

export default i18n

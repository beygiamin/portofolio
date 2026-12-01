import { useTranslation } from 'react-i18next'
import { isSupportedLanguage } from '../i18n'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const language = i18n.resolvedLanguage?.split('-')[0] ?? 'en'

  const changeLanguage = (nextLanguage: string) => {
    if (isSupportedLanguage(nextLanguage)) {
      void i18n.changeLanguage(nextLanguage)
    }
  }

  return (
    <label className="language-control">
      <span className="sr-only">{t('language.label')}</span>
      <select
        aria-label={t('language.label')}
        className="language-select"
        onChange={(event) => changeLanguage(event.target.value)}
        value={language}
      >
        <option value="en">{t('language.english')}</option>
        <option value="fa">{t('language.persian')}</option>
      </select>
    </label>
  )
}

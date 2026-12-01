import { SocialLinks } from '../components/SocialLinks'
import { contactEmail } from '../data/portfolio'
import { useTranslation } from 'react-i18next'

interface ContactSectionProps {
  onCelebrate: () => void
}

export function ContactSection({ onCelebrate }: ContactSectionProps) {
  const { i18n, t } = useTranslation('portfolio')
  const { t: tc } = useTranslation('common')
  const year = new Intl.DateTimeFormat(i18n.resolvedLanguage ?? 'en', {
    year: 'numeric',
    calendar: 'gregory',
  }).format(new Date())

  return (
    <footer className="section-panel contact-panel" id="contact">
      <div className="contact-kicker">{t('contact.kicker')}</div>
      <h2>{t('contact.title')}</h2>
      <p>{t('contact.description')}</p>
      <SocialLinks />
      <div className="contact-footer">
        <span>{t('contact.copyright', { year })}</span>
        <span className="easter-egg-hint">
          <span>{t('contact.konamiHint')}</span>
          <button
            aria-label={t('contact.secretFanfare')}
            onClick={onCelebrate}
            title={t('contact.secretFanfare')}
            type="button"
          >
            ★
          </button>
        </span>
      </div>
      <a className="sr-only" href={`mailto:${contactEmail}`}>
        {tc('accessibility.email', { email: contactEmail })}
      </a>
    </footer>
  )
}

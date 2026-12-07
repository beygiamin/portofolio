import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './LanguageSwitcher'
import type { SoundEffect } from '../hooks/useAudio'
import type { Theme } from '../hooks/useTheme'

const navigation = [
  { id: 'about', label: 'navigation.about' },
  { id: 'career', label: 'navigation.career' },
  { id: 'arsenal', label: 'navigation.arsenal' },
  { id: 'work', label: 'navigation.work' },
  { id: 'testimonials', label: 'navigation.testimonials' },
  { id: 'contact', label: 'navigation.contact' },
] as const

interface SiteHeaderProps {
  activeSection: string
  theme: Theme
  soundEnabled: boolean
  onThemeToggle: () => void
  onSoundToggle: () => void
  play: (effect: SoundEffect) => void
}

export function SiteHeader({
  activeSection,
  theme,
  soundEnabled,
  onThemeToggle,
  onSoundToggle,
  play,
}: SiteHeaderProps) {
  const { t: tc } = useTranslation('common')
  const { t } = useTranslation('portfolio')

  return (
    <header className="site-header">
      <a aria-label={tc('accessibility.home')} className="brand" href="#top">
        <span aria-hidden="true" className="brand-cube">◈</span>
        <span>{tc('brand.portfolio')}</span>
      </a>

      <nav aria-label={tc('accessibility.navigation')} className="site-nav">
        {navigation.map((item) => (
          <a
            aria-current={activeSection === item.id ? 'location' : undefined}
            className={activeSection === item.id ? 'nav-link nav-link-active' : 'nav-link'}
            href={`#${item.id}`}
            key={item.id}
            onMouseEnter={() => play('hover')}
          >
            {t(item.label)}
          </a>
        ))}
      </nav>

      <div className="header-controls">
        <LanguageSwitcher />
        <div aria-label={tc('accessibility.coreTechnologies')} className="header-tech">
          <span>.NET</span>
          <span>Java</span>
          <span>Rust</span>
          <span>React</span>
        </div>
        <button
          aria-label={soundEnabled ? tc('accessibility.turnSoundOff') : tc('accessibility.turnSoundOn')}
          aria-pressed={soundEnabled}
          className="utility-button"
          onClick={onSoundToggle}
          title={tc('accessibility.toggleSound')}
          type="button"
        >
          <span aria-hidden="true">{soundEnabled ? '♫' : '♪'}</span>
          <span className="utility-label">{soundEnabled ? tc('sound.on') : tc('sound.off')}</span>
        </button>
        <button
          aria-label={theme === 'dark' ? tc('accessibility.switchToLight') : tc('accessibility.switchToDark')}
          className="utility-button theme-button"
          onClick={onThemeToggle}
          title={tc('accessibility.toggleTheme')}
          type="button"
        >
          <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
        </button>
      </div>
    </header>
  )
}

import type { SoundEffect } from '../hooks/useAudio'
import type { Theme } from '../hooks/useTheme'

const navigation = [
  { id: 'about', label: '01. ABOUT' },
  { id: 'career', label: '02. CAREER' },
  { id: 'arsenal', label: '03. ARSENAL' },
  { id: 'work', label: '04. WORK' },
  { id: 'contact', label: '05. CONTACT' },
]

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
  return (
    <header className="site-header">
      <a aria-label="System Disturber home" className="brand" href="#top">
        <span aria-hidden="true" className="brand-cube">◈</span>
        <span>MY PORTFOLIO</span>
      </a>

      <nav aria-label="Main navigation" className="site-nav">
        {navigation.map((item) => (
          <a
            aria-current={activeSection === item.id ? 'location' : undefined}
            className={activeSection === item.id ? 'nav-link nav-link-active' : 'nav-link'}
            href={`#${item.id}`}
            key={item.id}
            onMouseEnter={() => play('hover')}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-controls">
        <div aria-label="Core technologies" className="header-tech">
          <span>.NET</span>
          <span>Java</span>
          <span>Rust</span>
          <span>React</span>
        </div>
        <button
          aria-label={soundEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
          aria-pressed={soundEnabled}
          className="utility-button"
          onClick={onSoundToggle}
          title="Toggle sound effects"
          type="button"
        >
          <span aria-hidden="true">{soundEnabled ? '♫' : '♪'}</span>
          <span className="utility-label">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
        </button>
        <button
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="utility-button theme-button"
          onClick={onThemeToggle}
          title="Toggle color theme"
          type="button"
        >
          <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
        </button>
      </div>
    </header>
  )
}

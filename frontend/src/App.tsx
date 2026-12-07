import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SiteHeader } from './components/SiteHeader'
import { useAudio } from './hooks/useAudio'
import { useKonamiCode } from './hooks/useKonamiCode'
import { useTheme } from './hooks/useTheme'
import { AboutSection } from './sections/AboutSection'
import { ArsenalSection } from './sections/ArsenalSection'
import { CareerSection } from './sections/CareerSection'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { WorkSection } from './sections/WorkSection'

interface ConfettiPiece {
  id: number
  color: string
  offset: number
  delay: number
}

const confettiColors = ['#3b82f6', '#facc15', '#fb7185', '#22c55e', '#f1f5f9']

function App() {
  const { i18n, t } = useTranslation('portfolio')
  const audio = useAudio()
  const { theme, toggle: toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('about')
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const confettiTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    document.title = t('metadata.title')
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = t('metadata.description')
  }, [i18n.resolvedLanguage, t])

  const celebrate = useCallback(() => {
    audio.play('fanfare')
    setConfetti(
      Array.from({ length: 42 }, (_, index) => ({
        id: index,
        color: confettiColors[index % confettiColors.length],
        offset: Math.random() * 100,
        delay: Math.random() * 0.8,
      })),
    )
    window.clearTimeout(confettiTimer.current)
    confettiTimer.current = window.setTimeout(() => setConfetti([]), 2800)
  }, [audio.play])

  useKonamiCode(celebrate)

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('#about, #career, #arsenal, #work, #testimonials, #contact'),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 0.75] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(
    () => () => window.clearTimeout(confettiTimer.current),
    [],
  )

  return (
    <main className="page-shell">
      <div aria-hidden="true" className="registration-mark registration-top-left">+</div>
      <div aria-hidden="true" className="registration-mark registration-top-right">+</div>
      <div className="portfolio-layout">
        <div className="hero-frame">
          <SiteHeader
            activeSection={activeSection}
            onSoundToggle={audio.toggle}
            onThemeToggle={toggleTheme}
            play={audio.play}
            soundEnabled={audio.enabled}
            theme={theme}
          />
          <HeroSection play={audio.play} />
        </div>
        <div className="content-sections">
          <AboutSection />
          <CareerSection />
          <ArsenalSection />
          <WorkSection />
          <TestimonialsSection />
          <ContactSection onCelebrate={celebrate} />
        </div>
      </div>
      {confetti.length > 0 && (
        <div aria-hidden="true" className="confetti-layer">
          {confetti.map((piece) => (
            <span
              className="confetti-piece"
              key={piece.id}
              style={{
                backgroundColor: piece.color,
                insetInlineStart: `${piece.offset}%`,
                animationDelay: `${piece.delay}s`,
              }}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default App

import { useRef, useState } from 'react'
import profileImage from '../../assets/screen.png'
import { HeadphonesArt, PixelCat, PixelGear } from '../components/PixelArt'
import { SocialLinks } from '../components/SocialLinks'
import type { SoundEffect } from '../hooks/useAudio'

interface HeroSectionProps {
  play: (effect: SoundEffect) => void
}

const catQuotes = [
  'Compiling... do not disturb!',
  '404: sleep not found',
  'Rust > everything?',
  'It works on my machine!',
  'git push --force? never.',
]

export function HeroSection({ play }: HeroSectionProps) {
  const [quoteIndex, setQuoteIndex] = useState(-1)
  const [turbo, setTurbo] = useState(false)
  const [waves, setWaves] = useState(false)
  const [heartBurst, setHeartBurst] = useState(false)
  const quoteTimer = useRef<number | undefined>(undefined)
  const turboTimer = useRef<number | undefined>(undefined)
  const heartTimer = useRef<number | undefined>(undefined)

  const triggerTurbo = () => {
    play('whir')
    setTurbo(true)
    window.clearTimeout(turboTimer.current)
    turboTimer.current = window.setTimeout(() => setTurbo(false), 900)
  }

  const triggerHeart = () => {
    play('one-up')
    setHeartBurst(true)
    window.clearTimeout(heartTimer.current)
    heartTimer.current = window.setTimeout(() => setHeartBurst(false), 1000)
  }

  const triggerCat = () => {
    play('meow')
    setQuoteIndex((index) => (index + 1) % catQuotes.length)
    window.clearTimeout(quoteTimer.current)
    quoteTimer.current = window.setTimeout(() => setQuoteIndex(-1), 2400)
  }

  return (
    <section aria-label="Introduction" className="hero-panel" id="top">
      <div aria-hidden="true" className="hero-cross hero-cross-one">+</div>
      <div aria-hidden="true" className="hero-cross hero-cross-two">✦</div>

      <div className="hero-stage">
        <div className="hero-avatar animate-float">
          <div className="avatar-art"><img alt="" src={profileImage} /></div>
          <span aria-hidden="true" className="avatar-heart">
            <button aria-label="Celebrate a 1-UP" onClick={triggerHeart} type="button">♥</button>
          </span>
          {heartBurst && (
            <span aria-hidden="true" className="heart-particles">
              {Array.from({ length: 6 }, (_, index) => <i key={index}>♥</i>)}
            </span>
          )}
        </div>

        <button
          aria-label="Show a developer quote from the pixel cat"
          className="pixel-cat animate-cat"
          onClick={triggerCat}
          title="Click for a dev quote"
          type="button"
        >
          {quoteIndex >= 0 && <span className="cat-speech">{catQuotes[quoteIndex]}</span>}
          <PixelCat />
        </button>

        <div className="hero-wordmark" aria-label="Portfolio">
          <div className="hero-word hero-word-top">
            <span>P</span>
            <button
              aria-label="Spin the backend core"
              className={`gear-button ${turbo ? 'gear-turbo' : ''}`}
              onClick={triggerTurbo}
              title="Click for turbo spin"
              type="button"
            >
              <PixelGear className="pixel-gear" />
            </button>
            <span>RT</span>
          </div>
          <div className="hero-word hero-word-bottom">FOLIO</div>
        </div>

        <button
          aria-label={waves ? 'Turn off the lo-fi pulse' : 'Turn on the lo-fi pulse'}
          aria-pressed={waves}
          className={`headphones ${waves ? 'headphones-active' : ''}`}
          onClick={() => {
            setWaves((active) => !active)
            play('click')
          }}
          title="Toggle lo-fi pulse"
          type="button"
        >
          <HeadphonesArt />
        </button>

        <aside className="sticky-note">
          <span aria-hidden="true" className="sticky-clip">▰</span>
          <p>
            Architecting resilient backend systems in <strong>C# .NET</strong>, Java &amp; Rust,
            married with snappy modern React &amp; Angular interfaces.
          </p>
        </aside>
      </div>

      <div className="hero-actions">
        <a className="tactile-button button-paper" href="#about" onClick={() => play('power-up')}>
          <span>Enter my world</span>
          <span aria-hidden="true">↓</span>
        </a>
        <SocialLinks compact />
      </div>
    </section>
  )
}

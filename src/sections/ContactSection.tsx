import { SocialLinks } from '../components/SocialLinks'
import { contactEmail } from '../data/portfolio'

interface ContactSectionProps {
  onCelebrate: () => void
}

export function ContactSection({ onCelebrate }: ContactSectionProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="section-panel contact-panel" id="contact">
      <div className="contact-kicker">05 // INITIATE_HANDSHAKE</div>
      <h2>LET&apos;S WORK TOGETHER</h2>
      <p>
        Got a challenging backend architecture problem, a full-stack product idea, or want to geek
        out over Rust and cinema? Drop me a message.
      </p>
      <SocialLinks />
      <div className="contact-footer">
        <span>© {year} MY PORTFOLIO. Built with pixels &amp; coffee.</span>
        <span className="easter-egg-hint">
          <span>Press ↑↑↓↓←→←→BA</span>
          <button aria-label="Play the secret fanfare" onClick={onCelebrate} title="Secret fanfare" type="button">
            ★
          </button>
        </span>
      </div>
      <a className="sr-only" href={`mailto:${contactEmail}`}>Email {contactEmail}</a>
    </footer>
  )
}

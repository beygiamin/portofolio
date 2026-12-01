import { contactEmail, socialLinks } from '../data/portfolio'

interface SocialLinksProps {
  compact?: boolean
}

export function SocialLinks({ compact = false }: SocialLinksProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <a className="tactile-button button-primary" href={`mailto:${contactEmail}`}>
        <span aria-hidden="true">✉</span>
        <span>Send good ideas</span>
      </a>
      {socialLinks.map((link) => (
        <a
          className={`social-link social-${link.tone} ${compact ? 'social-compact' : ''}`}
          href={link.href}
          key={link.label}
          rel="noreferrer"
          target="_blank"
        >
          <span aria-hidden="true">{link.icon}</span>
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  )
}

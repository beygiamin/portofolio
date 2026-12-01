import profileImage from '../../assets/screen.png'
import { SectionHeading } from '../components/SectionHeading'

const metrics = [
  { label: 'PRIMARY_FOCUS', value: 'Backend & Systems' },
  { label: 'FRONTEND_CRAFT', value: 'Angular / React' },
  { label: 'COFFEE_INTAKE', value: '∞ Cups / Day', accent: true },
]

export function AboutSection() {
  return (
    <section className="section-panel" id="about">
      <SectionHeading number="01" title="ABOUT_ME.TXT" file="ABOUT_ME.TXT" status="STATUS: ONLINE" />
      <div className="about-grid">
        <div className="profile-frame">
          <div className="profile-art"><img alt="Portfolio owner" src={profileImage} /></div>
          <div className="profile-status">
            <span>LVL 99 ENGINEER</span>
            <span><i aria-hidden="true" /> READY</span>
          </div>
        </div>
        <div className="about-copy">
          <span className="identity-tag">Professional System Disturber™</span>
          <h3>Senior Software Developer</h3>
          <p>
            I&apos;m a backend-heavy full-stack engineer who loves turning complex business logic into
            clean, resilient, and ridiculously fast software. Whether I&apos;m designing distributed
            services in <strong>C# .NET</strong>, <strong>Java (Spring Boot)</strong>, or <strong>Rust</strong>,
            or crafting snappy interfaces with <strong>Angular</strong> and <strong>React</strong>, I care
            deeply about architecture that scales without losing its soul.
          </p>
          <div className="metrics-grid">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <span>{metric.label}</span>
                <strong className={metric.accent ? 'metric-accent' : ''}>{metric.value}</strong>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

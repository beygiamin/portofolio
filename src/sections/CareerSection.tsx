import { SectionHeading } from '../components/SectionHeading'
import { TechChip } from '../components/TechChip'
import { experiences } from '../data/portfolio'

export function CareerSection() {
  return (
    <section className="section-panel" id="career">
      <SectionHeading number="02" title="CAREER_LOG" file="EXPERIENCE.JSON" />
      <div className="card-grid card-grid-two">
        {experiences.map((experience) => (
          <article className="neo-card career-card" key={experience.company}>
            <div className="card-meta">
              <span className={`role-badge ${experience.status === 'CURRENT' ? 'role-current' : 'role-previous'}`}>
                {experience.position}
              </span>
              <span className="status-label">{experience.period}</span>
            </div>
            <h3>{experience.company}</h3>
            <p>{experience.description}</p>
            <div className="card-tags">
              {experience.technologies.map((technology) => <TechChip key={technology}>{technology}</TechChip>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

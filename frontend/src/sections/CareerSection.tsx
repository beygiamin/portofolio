import { SectionHeading } from '../components/SectionHeading'
import { TechChip } from '../components/TechChip'
import { experiences } from '../data/portfolio'
import { useTranslation } from 'react-i18next'

export function CareerSection() {
  const { t } = useTranslation('portfolio')

  return (
    <section className="section-panel" id="career">
      <SectionHeading number="02" title={t('career.title')} file={t('career.file')} />
      <div className="card-grid card-grid-two">
        {experiences.map((experience) => (
          <article className="neo-card career-card" key={experience.company}>
            <div className="card-meta">
              <span className={`role-badge ${experience.id === 'sepidz' ? 'role-current' : 'role-previous'}`}>
                {t(`career.experiences.${experience.id}.position`)}
              </span>
              <span className="status-label">{t(`career.experiences.${experience.id}.period`)}</span>
            </div>
            <h3>{experience.company}</h3>
            <p>{t(`career.experiences.${experience.id}.description`)}</p>
            <div className="card-tags">
              {experience.technologies.map((technology) => <TechChip key={technology}>{technology}</TechChip>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import { SectionHeading } from '../components/SectionHeading'
import { TechChip } from '../components/TechChip'
import { projects } from '../data/portfolio'
import { useTranslation } from 'react-i18next'

export function WorkSection() {
  const { t } = useTranslation('portfolio')

  return (
    <section className="section-panel" id="work">
      <SectionHeading number="04" title={t('work.title')} file={t('work.file')} />
      <div className="card-grid card-grid-two">
        {projects.map((project) => (
          <article className="neo-card project-card" key={project.id}>
            <div>
              <span className="project-number">{t(`work.projects.${project.id}.number`)}</span>
              <h3>{t(`work.projects.${project.id}.name`)}</h3>
              <p>{t(`work.projects.${project.id}.description`)}</p>
            </div>
            <div className="project-footer">
              <div className="card-tags">
                {project.stack.map((technology) => <TechChip key={technology}>{technology}</TechChip>)}
              </div>
              <a
                aria-label={t('work.sourceCode', { project: t(`work.projects.${project.id}.name`) })}
                className="repo-link"
                href={project.repository}
                rel="noreferrer"
                target="_blank"
              >
                {t('work.github')} ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

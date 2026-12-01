import { SectionHeading } from '../components/SectionHeading'
import { technologyGroups } from '../data/portfolio'
import { useTranslation } from 'react-i18next'

export function ArsenalSection() {
  const { t } = useTranslation('portfolio')

  return (
    <section className="section-panel" id="arsenal">
      <SectionHeading number="03" title={t('arsenal.title')} file={t('arsenal.file')} />
      <div className="arsenal-groups">
        {technologyGroups.map((group) => (
          <div className="arsenal-group" key={group.id}>
            <h3 className={`arsenal-title tone-${group.tone}`}>
              <img alt="" aria-hidden="true" className="arsenal-icon" src={group.icon} />
              {t(`arsenal.groups.${group.id}`)}
            </h3>
            <ul className="technology-grid">
              {group.technologies.map((technology) => (
                <li className="technology-tile" key={technology.name}>
                  {technology.icon ? (
                    <img
                      alt=""
                      aria-hidden="true"
                      className={`technology-icon ${technology.iconClass ?? ''}`}
                      src={technology.icon}
                    />
                  ) : (
                    <span aria-hidden="true" className={`technology-dot tone-${group.tone}`} />
                  )}
                  <span>{technology.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

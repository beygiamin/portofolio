import { SectionHeading } from '../components/SectionHeading'
import { technologyGroups } from '../data/portfolio'

export function ArsenalSection() {
  return (
    <section className="section-panel" id="arsenal">
      <SectionHeading number="03" title="ARSENAL" file="TECH_STACK_MATRIX" />
      <div className="arsenal-groups">
        {technologyGroups.map((group) => (
          <div className="arsenal-group" key={group.name}>
            <h3 className={`arsenal-title tone-${group.tone}`}>
              <img alt="" aria-hidden="true" className="arsenal-icon" src={group.icon} />
              {group.name}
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

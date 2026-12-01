import { SectionHeading } from '../components/SectionHeading'
import { TechChip } from '../components/TechChip'
import { projects } from '../data/portfolio'

export function WorkSection() {
  return (
    <section className="section-panel" id="work">
      <SectionHeading number="04" title="SELECTED_WORK" file="CASE_STUDIES" />
      <div className="card-grid card-grid-three">
        {projects.map((project) => (
          <article className="neo-card project-card" key={project.number}>
            <div>
              <span className="project-number">{project.number}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-footer">
              <div className="card-tags">
                {project.stack.map((technology) => <TechChip key={technology}>{technology}</TechChip>)}
              </div>
              <a
                aria-label={`Source code for ${project.name} on GitHub`}
                className="repo-link"
                href={project.repository}
                rel="noreferrer"
                target="_blank"
              >
                GitHub ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

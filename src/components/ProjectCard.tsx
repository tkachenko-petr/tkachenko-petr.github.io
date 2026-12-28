import type { Project } from '../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const { screenshot } = project
  const titleId = `project-${project.id}`

  return (
    <article className="project-card" aria-labelledby={titleId} data-scroll-reveal>
      <div className="project-media">
        <figure className="project-preview">
          <div className="project-image">
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="text-muted">{screenshot.caption}</figcaption>
        </figure>
        <div className="project-actions">
          <a className="button button-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            Открыть демо <ProjectArrow />
          </a>
          {project.repositoryUrl && (
            <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              {project.repositoryLabel ?? 'Исходный код'} <ProjectArrow />
            </a>
          )}
        </div>
        {project.note && <p className="project-note text-muted">{project.note}</p>}
      </div>
      <div className="project-content">
        <div className="project-summary">
          <div className="project-meta text-caption">
            <span className="project-kind">{project.kind}</span>
            {project.status && <span className="text-muted">{project.status}</span>}
          </div>
          <h3 id={titleId}>{project.title}</h3>
          <p className="text-body text-muted">{project.description}</p>
          <div className="project-details">
            <h4>Возможности</h4>
            <ul className="project-features text-muted" role="list">
              {project.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
            <ul className="project-stack" role="list" aria-label="Технологии">
              {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
        </div>
        {project.caseUrl && (
          <a className="project-case" href={project.caseUrl}>
            Подробнее о проекте <ProjectArrow internal />
          </a>
        )}
      </div>
    </article>
  )
}

function ProjectArrow({ internal = false }: { internal?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={internal ? 'M4 12h16m-7-7 7 7-7 7' : 'M6 18 18 6M6 6h12v12'}
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

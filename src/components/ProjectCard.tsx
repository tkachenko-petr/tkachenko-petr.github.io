import { useSyncExternalStore } from 'react'
import { ImagePreview } from './Lightbox'
import type { Project } from '../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const { screenshot } = project
  const titleId = `project-${project.id}`

  return (
    <article className="project-card" aria-labelledby={titleId} data-scroll-reveal>
      <div className="project-media">
        <ImagePreview images={[screenshot]} />
        <ProjectActions project={project} />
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
        </div>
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
    </article>
  )
}

const compact = typeof window !== 'undefined' && window.matchMedia('(width < 960px)')
function subscribe(callback: () => void) {
  if (!compact) return () => {}
  compact.addEventListener('change', callback)
  return () => compact.removeEventListener('change', callback)
}

// Keep keyboard order aligned with the two different button layouts.
export function ProjectActions({ project, showCase = true }: { project: Project; showCase?: boolean }) {
  const mobile = useSyncExternalStore(subscribe, () => compact && compact.matches, () => false)
  const details = showCase && project.caseUrl && (
    <a key="case" className="button project-case" href={project.caseUrl}>
      Подробнее о проекте <ProjectArrow internal />
    </a>
  )
  return (
    <div className="project-actions">
      <a className="button button-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
        Открыть демо <ProjectArrow />
      </a>
      {mobile && details}
      {project.repositoryUrl && (
        <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
          {project.repositoryLabel ?? 'Исходный код'} <ProjectArrow />
        </a>
      )}
      {!mobile && details}
    </div>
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

import type { Project } from '../data/projects'

function ProjectLink({ href, label, name }: { href: string; label: string; name?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={name}>
      {label}
      <svg viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M92 6C52 -3 1 5 2 23S60 46 95 38S126 12 99 6Q84 2 68 3" />
      </svg>
    </a>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const image = `${import.meta.env.BASE_URL}projects/${project.image}.jpg`

  return (
    <article className="project-card reveal-target">
      <a className="project-preview" href={image} target="_blank" rel="noreferrer"
        aria-label={`Open full screenshot of ${project.title}`}>
        <img src={image} alt={project.alt} width="1360" height="850" loading="lazy" />
      </a>
      <div className="project-body">
        <h3>{project.title}</h3>
        <strong>{project.type}</strong>
        <p>{project.summary}</p>
        <p className="project-tech">{project.tech.join(' · ')}</p>
        <div className="project-links">
          <ProjectLink href={project.live} label={project.customerDemo ? 'Admin demo' : 'Live site'} />
          {project.customerDemo && (
            <ProjectLink href={project.customerDemo} label="Customer demo" />
          )}
          {project.calculator && (
            <ProjectLink href={project.calculator} label="Price calculator" />
          )}
          {project.repo && (
            <ProjectLink href={`https://github.com/umuttig37/${project.repo}`}
              label="GitHub" name={`${project.title} on GitHub`} />
          )}
        </div>
        <details className="project-decision">
          <summary>{project.decision.title}</summary>
          <p>{project.decision.text}</p>
        </details>
      </div>
    </article>
  )
}

import type { Project } from '../data/projects'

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
          <a href={project.live} target="_blank" rel="noreferrer">
            {project.customerDemo ? 'Admin demo' : 'Live site'}
          </a>
          {project.customerDemo && (
            <a href={project.customerDemo} target="_blank" rel="noreferrer">Customer demo</a>
          )}
          {project.calculator && (
            <a href={project.calculator} target="_blank" rel="noreferrer">Price calculator</a>
          )}
          {project.repo && (
            <a href={`https://github.com/umuttig37/${project.repo}`} target="_blank" rel="noreferrer"
              aria-label={`${project.title} on GitHub`}>GitHub</a>
          )}
          <a href={image} target="_blank" rel="noreferrer"
            aria-label={`View ${project.title} screenshot`}>View screenshot</a>
        </div>
      </div>
    </article>
  )
}

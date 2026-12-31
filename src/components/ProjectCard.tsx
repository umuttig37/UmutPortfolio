import { useId, useState } from 'react'
import type { Project } from '../data/projects'
import { Words } from './Words'
import { PrivateRepository } from './PrivateRepository'

function ProjectDecision({ decision }: Pick<Project, 'decision'>) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className="project-decision">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {decision.title}
      </button>
      <div id={id} className="decision-answer" aria-hidden={!open}>
        <p><Words>{decision.text}</Words></p>
      </div>
    </div>
  )
}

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
        <h3><Words>{project.title}</Words></h3>
        <strong><Words>{project.type}</Words></strong>
        <p><Words>{project.summary}</Words></p>
        <p className="project-tech"><Words>{project.tech.join(' · ')}</Words></p>
        <div className="project-links">
          <ProjectLink href={project.live} label={project.customerDemo ? 'Admin demo' : 'Live site'} />
          {project.customerDemo && (
            <ProjectLink href={project.customerDemo} label="Customer demo" />
          )}
          {project.calculator && (
            <ProjectLink href={project.calculator} label="Price calculator" />
          )}
          {project.repo ? (
            <ProjectLink href={`https://github.com/umuttig37/${project.repo}`}
              label="GitHub" name={`${project.title} on GitHub`} />
          ) : <PrivateRepository description={project.repoDescription} />}
        </div>
        <ProjectDecision decision={project.decision} />
      </div>
    </article>
  )
}

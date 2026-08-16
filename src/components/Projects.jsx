import { projects } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading number="04" title="Projects" />

        <div className="projects-list">
          {projects.map((project, i) => (
            <article className="project-card card reveal" key={project.name} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="project-index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </div>

              <div className="project-body">
                <div className="project-heading">
                  <h3 className="project-name">{project.name}</h3>
                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name} link`}
                    >
                      Visit ↗
                    </a>
                  )}
                </div>

                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>

                <ul className="project-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {project.tech?.length > 0 && (
                  <div className="project-tags">
                    {project.tech.map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

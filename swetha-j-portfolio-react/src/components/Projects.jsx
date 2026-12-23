import { useState } from 'react';
import { projects } from '../data/portfolio.js';

function DeviceMockup({ title }) {
  return (
    <svg className="project-card__device" viewBox="0 0 120 150" aria-hidden="true">
      <rect x="28" y="6" width="64" height="128" rx="12" className="device__phone" />
      <rect x="36" y="20" width="48" height="88" rx="5" className="device__screen" />
      <rect x="42" y="28" width="36" height="7" rx="3.5" className="device__bar device__bar--dark" />
      <rect x="42" y="42" width="36" height="24" rx="4" className="device__bar device__bar--soft" />
      <rect x="42" y="72" width="24" height="6" rx="3" className="device__bar" />
      <rect x="42" y="83" width="30" height="6" rx="3" className="device__bar" />
      <rect x="42" y="96" width="36" height="10" rx="5" className="device__bar device__bar--dark" />
      <circle cx="60" cy="122" r="4" className="device__bar" />
      <title>{title}</title>
    </svg>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <section className="projects" id="projects">
      <h2 className="projects__content reveal" aria-label="Content">
        <span aria-hidden="true">CONTENT</span>
      </h2>
      <p className="projects__hint reveal">Tap a project card to see its tech stack and features.</p>

      <div className="projects__cards" role="tablist" aria-label="Projects">
        {projects.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={active === index}
            className={`project-card project-card--${item.color} reveal${
              active === index ? ' is-active' : ''
            }`}
            style={{ transitionDelay: `${index * 90}ms` }}
            onClick={() => setActive(index)}
          >
            <DeviceMockup title={item.title} />
            <span className="project-card__number">{index + 1}</span>
            <span className="project-card__title">{item.title}</span>
            <span className="project-card__short">{item.short}</span>
            {item.links?.liveDemo && (
              <span className="project-card__live-badge" aria-hidden="true">
                Live Demo ↗
              </span>
            )}
          </button>
        ))}
      </div>

      <article key={project.title} className="project-detail" aria-live="polite">
        <div>
          <p className="project-detail__kicker">
            Project {active + 1} of {projects.length}
          </p>
          <h3>{project.title}</h3>
          <ul className="chips">
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {(project.links?.liveDemo || project.links?.github) && (
            <div className="project-detail__actions">
              {project.links.liveDemo && (
                <a
                  className="project-link project-link--live"
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} live demo in a new tab`}
                >
                  <span aria-hidden="true">↗</span> Live Demo
                </a>
              )}
              {project.links.github && (
                <a
                  className="project-link project-link--github"
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} GitHub repository in a new tab`}
                >
                  <span aria-hidden="true">{'</>'}</span> GitHub
                </a>
              )}
            </div>
          )}
        </div>
        <ul className="project-detail__features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

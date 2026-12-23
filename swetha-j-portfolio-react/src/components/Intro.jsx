import { experience, profile, skillGroups } from '../data/portfolio.js';

const software = ['React', 'Next.js', 'WordPress', 'Spring Boot', 'MySQL', 'Figma', 'Git', 'VS Code'];

export default function Intro() {
  return (
    <section className="intro" id="about">
      <div className="intro__lead reveal">
        <h2>
          Hi, I&rsquo;m <span>Swetha</span>
        </h2>
        <p className="intro__role">
          {profile.role} | {profile.tagline}
        </p>
        <p>{profile.about}</p>
        <div className="intro__actions">
          <a className="btn btn--dark" href="#projects">
            View my work
          </a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
      </div>

      <div className="intro__columns">
        <div className="intro__col reveal" id="experience">
          <h3>Experience</h3>
          {experience.map((job) => (
            <article key={job.title} className="job">
              <p className="job__period">{job.period}</p>
              <h4>{job.title}</h4>
              <p className="job__company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="intro__col reveal">
          <h3>Contact</h3>
          <ul className="contact-list">
            <li>
              <span>Phone</span>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedinHref} target="_blank" rel="noreferrer">
                {profile.linkedinLabel}
              </a>
            </li>
            <li>
              <span>Location</span>
              <p>{profile.location}</p>
            </li>
            <li>
              <span>Languages</span>
              <p>{profile.languages.join(' · ')}</p>
            </li>
          </ul>

          <h3 className="intro__software-title">Software</h3>
          <ul className="software">
            {software.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <p className="intro__note">
            {skillGroups.length} skill areas, from AI development tools to deployment.
          </p>
        </div>
      </div>
    </section>
  );
}

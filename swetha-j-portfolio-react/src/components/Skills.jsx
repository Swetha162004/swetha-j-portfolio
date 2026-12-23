import { skillGroups } from '../data/portfolio.js';

const marqueeItems = skillGroups.flatMap((group) => group.skills);

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-head reveal">
        <p className="section-head__kicker">What I work with</p>
        <h2>Skills</h2>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill} ✦</span>
          ))}
        </div>
      </div>

      <div className="skills__grid">
        {skillGroups.map((group, groupIndex) => (
          <article
            key={group.title}
            className="skill-card reveal"
            style={{ transitionDelay: `${groupIndex * 80}ms` }}
          >
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

import { education } from '../data/portfolio.js';

export default function Education() {
  return (
    <section className="education" id="education">
      <div className="section-head reveal">
        <p className="section-head__kicker">My background</p>
        <h2>Education</h2>
      </div>
      <div className="education__list">
        {education.map((item, index) => (
          <article
            key={item.title}
            className="education__item reveal"
            style={{ transitionDelay: `${index * 80}ms` }}
          >
            <p className="education__period">{item.period}</p>
            <div>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

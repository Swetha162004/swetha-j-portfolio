import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner reveal">
        <p className="footer__kicker">Have a project in mind?</p>
        <h2>Let&rsquo;s build something clean, fast and mobile-friendly.</h2>
        <div className="footer__actions">
          <a className="btn btn--light" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="btn btn--outline" href={profile.phoneHref}>
            {profile.phone}
          </a>
          <a className="btn btn--outline" href={profile.linkedinHref} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <p className="footer__meta">
          {profile.name} · {profile.role} · {profile.location}
        </p>
      </div>
    </footer>
  );
}

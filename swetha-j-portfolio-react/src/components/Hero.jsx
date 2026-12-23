import { profile } from '../data/portfolio.js';

const title = 'PORTFOLIO';

/** Simple flat illustration of a professional woman, drawn in SVG. */
function Illustration() {
  return (
    <svg
      className="hero__art"
      viewBox="0 0 320 380"
      role="img"
      aria-label="Illustration of Swetha J"
    >
      <circle cx="160" cy="170" r="140" className="art__halo" />
      <path d="M96 340c6-62 30-92 64-92s58 30 64 92Z" className="art__blazer" />
      <path d="M138 252h44l-22 58Z" className="art__top" />
      <path d="M160 92c-34 0-52 24-52 58 0 44 16 96 26 118l18-84h16l18 84c10-22 26-74 26-118 0-34-18-58-52-58Z" className="art__hair" />
      <ellipse cx="160" cy="142" rx="38" ry="44" className="art__skin" />
      <path d="M122 138c0-34 18-52 38-52s38 18 38 52c-10-22-24-30-38-30s-28 8-38 30Z" className="art__hair" />
      <circle cx="146" cy="146" r="3.4" className="art__eye" />
      <circle cx="174" cy="146" r="3.4" className="art__eye" />
      <path d="M138 134q8-5 16 0M166 134q8-5 16 0" className="art__brow" />
      <path d="M150 168q10 8 20 0" className="art__smile" />
      <circle cx="132" cy="160" r="6" className="art__blush" />
      <circle cx="188" cy="160" r="6" className="art__blush" />
      <rect x="118" y="300" width="84" height="52" rx="8" className="art__laptop" />
      <rect x="126" y="308" width="68" height="36" rx="4" className="art__screen" />
      <path d="M146 318l-10 8 10 8M174 318l10 8-10 8" className="art__code" />
    </svg>
  );
}

function IdCard() {
  return (
    <div className="id-card" aria-hidden="true">
      <span className="id-card__strap" />
      <span className="id-card__clip" />
      <div className="id-card__body">
        <div className="id-card__photo">SJ</div>
        <p className="id-card__name">{profile.name}</p>
        <p className="id-card__role">{profile.role}</p>
        <p className="id-card__tag">{profile.tagline}</p>
        <span className="id-card__dots">
          <i /><i /><i />
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <h1 className="hero__title" aria-label="Portfolio">
        {title.split('').map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            className="hero__letter"
            style={{ animationDelay: `${index * 70}ms` }}
            aria-hidden="true"
          >
            {letter}
          </span>
        ))}
      </h1>
      <p className="hero__name">{profile.name.toUpperCase()}</p>
      <div className="hero__stage">
        <IdCard />
        <Illustration />
        <div className="hero__badge hero__badge--one">React.js</div>
        <div className="hero__badge hero__badge--two">WordPress</div>
        <div className="hero__badge hero__badge--three">Spring Boot</div>
      </div>
      <p className="hero__scroll" aria-hidden="true">
        Scroll to explore ↓
      </p>
    </section>
  );
}

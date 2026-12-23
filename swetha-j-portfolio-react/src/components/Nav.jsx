const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label="Swetha J — back to top">
        SJ<span>.</span>
      </a>
      <nav className="nav__links" aria-label="Sections">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav__cta" href="#contact">
        Hire me
      </a>
    </header>
  );
}

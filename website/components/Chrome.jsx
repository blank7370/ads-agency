import { site, services } from '../lib/site';

const AUDIT = '/free-ad-audit/';

export function Cta({ href = AUDIT, children = 'Get a free ad audit', className = '' }) {
  return (
    <a className={`m-btn-2 ${className}`} href={href}>
      <span className="m-btn-2__label">{children}</span>
      <span className="m-btn-2__icon" aria-hidden="true">+</span>
    </a>
  );
}

const Logo = () => <a className="nav__logo" href="/">{site.name}</a>;

export function Nav() {
  const links = [['/#services', 'Services'], ['/pricing/', 'Pricing'], ['/results/', 'Results'], ['/about/', 'About'], ['/careers/', 'Careers']];
  const menu = [...services.map((s) => [`/${s.slug}/`, s.name]), ['/pricing/', 'Pricing'], ['/results/', 'Results'], ['/about/', 'About'], ['/careers/', 'Careers'], ['/guides/', 'Guides']];
  return (
    <header id="nav" className="nav">
      <Logo />
      <Cta className="nav__cta" />
      <nav className="nav__links" aria-label="Main">
        {links.map(([href, label]) => <a key={href} className="nav__link" href={href}>{label}</a>)}
      </nav>
      <button className="nav__menu m-icon" type="button" aria-expanded="false" aria-controls="menu">Menu +</button>
      <div className="menu" id="menu" hidden>
        <div className="menu__top">
          <Logo />
          <button className="menu__close m-icon" type="button">Close ×</button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          {menu.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <Cta className="menu__cta" />
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="footer">
      <div className="ft-cols grid">
        <div className="ft-col">
          <p className="m-text-5">Visit</p>
          <p className="m-text">{site.address || 'Helsinki, Finland'}</p>
        </div>
        <div className="ft-col">
          <p className="m-text-5">Talk</p>
          <ul className="m-text">
            {site.phone && <li><a className="m-link-2" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
            {site.email && <li><a className="m-link-2" href={`mailto:${site.email}`}>{site.email}</a></li>}
            <li><a className="m-link-2" href={AUDIT}>Book a free audit call</a></li>
          </ul>
        </div>
        <nav className="ft-col" aria-label="Services">
          <p className="m-text-5">Services</p>
          <ul className="m-text">
            {services.map((s) => <li key={s.slug}><a className="m-link-2" href={`/${s.slug}/`}>{s.name}</a></li>)}
            <li><a className="m-link-2" href="/industries/home-services/">Home services</a></li>
            <li><a className="m-link-2" href="/industries/beauty-clinics/">Beauty clinics</a></li>
          </ul>
        </nav>
        <nav className="ft-col" aria-label="Company">
          <p className="m-text-5">Company</p>
          <ul className="m-text">
            {[['about', 'About'], ['careers', 'Careers'], ['guides', 'Guides'], ['privacy', 'Privacy'], ['cookies', 'Cookies'], ['terms', 'Terms']].map(([slug, label]) => (
              <li key={slug}><a className="m-link-2" href={`/${slug}/`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ft-mark" style={{ '--len': 15.6 }}>{site.name}</p>
      <div className="ft-base m-text-6">
        <p>© {year} {site.name}{site.yTunnus && ` · Y-tunnus ${site.yTunnus}`} · Design: <a href="https://8b.com/" style={{ color: 'inherit' }}>8B</a>.</p>
        <p>Google Ads and Meta ads for small service businesses.</p>
      </div>
    </footer>
  );
}

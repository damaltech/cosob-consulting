import { Link, NavLink } from 'react-router-dom'
import { SITE_NAV } from '../navigation'

export function SiteHeader({
  menuOpen,
  setMenuOpen,
  theme,
  toggleTheme,
  closeMenu,
}) {
  const navCls = ({ isActive }) =>
    ['nav-route', isActive ? 'nav-route-is-active' : ''].filter(Boolean).join(' ')

  const contactCls = ({ isActive }) =>
    ['nav-route', 'nav-cta', isActive ? 'nav-route-is-active' : ''].filter(Boolean).join(' ')

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <img src="/logo.png" alt="COSOB CONSULTING logo" width="120" height="120" />
          <span className="brand-text">
            <span className="brand-name">COSOB CONSULTING</span>
            <span className="brand-tag">Advisory · Implementation</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {SITE_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={navCls}>
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className={contactCls}>
            Contact us
          </NavLink>
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <span aria-hidden className="theme-toggle-icon">
              {theme === 'dark' ? '☀️' : '🌙'}
            </span>
            <span className="theme-toggle-text">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            Menu
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        {SITE_NAV.map((item) => (
          <NavLink key={item.to} to={item.to} className={navCls} onClick={closeMenu}>
            {item.label}
          </NavLink>
        ))}
        <NavLink to="/contact" className={contactCls} onClick={closeMenu}>
          Contact us
        </NavLink>
      </nav>
    </header>
  )
}

import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function SiteHeader() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact Us' },
  ]

  return (
    <header className="imrf-site-header">
      <div className="imrf-site-header__inner">
        <Link to="/" className="imrf-site-header__logo" aria-label="IMRF Home">
          <span className="imrf-site-header__logo-mark">IM</span>
          <span className="imrf-site-header__logo-text">IMRF</span>
        </Link>

        <button
          className="imrf-site-header__mobile-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="imrf-nav"
        >
          <span className="imrf-site-header__hamburger-line" />
          <span className="imrf-site-header__hamburger-line" />
          <span className="imrf-site-header__hamburger-line" />
        </button>

        <nav id="imrf-nav" className={mobileOpen ? 'imrf-site-header__nav is-open' : 'imrf-site-header__nav'}>
          <ul className="imrf-site-header__list">
            {navLinks.map((link) => {
              const active = isHome
                ? link.to === '/'
                : location.pathname.startsWith(link.to)
              return (
                <li key={link.to} className="imrf-site-header__item">
                  <Link
                    to={link.to}
                    className={active ? 'imrf-site-header__link is-active' : 'imrf-site-header__link'}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}


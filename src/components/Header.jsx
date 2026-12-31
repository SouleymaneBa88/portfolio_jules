import { useState } from 'react'
import BrandLogo from './BrandLogo'
import './Header.css'

const links = [
  { label: 'Parcours', href: '#parcours' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Le Griot', href: '#griot' },
  { label: 'Contact', href: '#contact' },
]

function ThemeIcon({ dark }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      ) : (
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      )}
    </svg>
  )
}

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dark = theme === 'dark'

  return (
    <div className="header-wrap">
      <header className="header surface">
        <a className="header-brand" href="#top" aria-label="Souleymane BA, accueil">
          <BrandLogo variant={dark ? 'sombre' : 'clair'} />
        </a>

        <nav className="header-nav" aria-label="Principale">
          {links.map((link) => (
            <a key={link.href} className="link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle btn"
            onClick={onToggleTheme}
            aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            <ThemeIcon dark={dark} />
          </button>
          <a href="#contact" className="header-cta btn">
            Me contacter
          </a>
          <button
            type="button"
            className="burger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Menu mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  )
}

export default Header

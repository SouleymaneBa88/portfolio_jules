import { useState } from 'react'
import { Link } from 'react-router'
import BrandLogo from './BrandLogo'
import './Header.css'

const links = [
  { label: 'Parcours', to: '/#parcours' },
  { label: 'Compétences', to: '/#competences' },
  { label: 'Projets', to: '/#projets' },
  { label: 'Le Griot', to: '/#griot' },
  { label: 'Contact', to: '#contact' },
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
        <Link className="header-brand" to="/" aria-label="Souleymane BA, accueil">
          <BrandLogo variant={dark ? 'sombre' : 'clair'} />
        </Link>

        <nav className="header-nav" aria-label="Principale">
          {links.map((link) => (
            <Link key={link.to} className="link" to={link.to}>
              {link.label}
            </Link>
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
          <Link to="#contact" className="header-cta btn">
            Me contacter
          </Link>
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
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}

export default Header

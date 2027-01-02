import { Link } from 'react-router'
import Band from './Band'
import BrandLogo from './BrandLogo'
import { contact, socials } from '../data/profile'
import './Contact.css'

function Contact({ theme }) {
  return (
    <footer id="contact" className="contact">
      <div className="contact-panel">
        <Band text="BA" cell={4} className="bands-scroll contact-band" />
        <div className="contact-inner">
          <p className="section-label contact-label">Contact</p>
          <h2 className="contact-title">
            Écrivons
            <br />
            la suite<span>.</span>
          </h2>

          <div className="contact-row">
            <div className="contact-mail">
              <a href={`mailto:${contact.email}`} className="contact-button btn">
                {contact.email} <span aria-hidden="true">↗</span>
              </a>
              <p>Je réponds personnellement à chaque message.</p>
            </div>
            <nav className="contact-socials" aria-label="Réseaux">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="contact-logo">
            {/* Le bloc a les couleurs inverses du thème, donc le logo aussi. */}
            <BrandLogo variant={theme === 'dark' ? 'clair' : 'sombre'} />
          </div>

          <div className="contact-foot">
            <span>© 2026 Souleymane BA</span>
            <span>Conçu et codé à Dakar</span>
            <Link to="#top">Retour en haut ↑</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Contact

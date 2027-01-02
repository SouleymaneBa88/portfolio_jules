import { useState } from 'react'
import { Link } from 'react-router'
import Cloth from './Cloth'
import KoraIcon from './KoraIcon'
import PictureSlot from './PictureSlot'
import { photos, stats } from '../data/profile'
import './Hero.css'

const FIRST_NAME = 'Souleymane'
const LAST_NAME = 'BA'

function Hero() {
  // Lettre du nom et bande du tissu mises en avant ensemble.
  const [active, setActive] = useState(null)

  const renderLetters = (word, offset) =>
    [...word].map((letter, i) => (
      <span
        key={i}
        className={active === offset + i ? 'letter letter-active' : 'letter'}
        onPointerEnter={() => setActive(offset + i)}
        onPointerLeave={() => setActive(null)}
      >
        {letter}
      </span>
    ))

  return (
    <section id="top" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge surface">
            <span className="dot" />
            <span>
              Disponible<span className="desktop-only"> pour de nouvelles missions</span> · Dakar
            </span>
          </div>

          <h1 className={active === null ? 'hero-title' : 'hero-title hero-title-focus'}>
            <span className="visually-hidden">Souleymane BA</span>
            <span aria-hidden="true">
              {renderLetters(FIRST_NAME, 0)}
              <br />
              <span className="accent">{renderLetters(LAST_NAME, FIRST_NAME.length)}.</span>
            </span>
          </h1>

          <p className="hero-role">Développeur full stack, IA et UI/UX</p>

          <p className="hero-intro desktop-only">
            Formé au web, au mobile et à l’intelligence artificielle chez Simplon Sénégal, je conçois
            et je développe des applications complètes, de l’interface utilisateur à la logique
            métier.
          </p>
          <p className="hero-intro hero-intro-mobile">
            Formé chez Simplon Sénégal, je développe des applications web et mobiles complètes, de
            l’interface à la logique métier.
          </p>

          <div className="hero-actions">
            <Link to="/#projets" className="hero-cta btn">
              Voir mes projets <span aria-hidden="true">↓</span>
            </Link>
            <Link to="/#griot" className="hero-cta-griot surface btn">
              <KoraIcon width={18} height={16} />
              Interroger mon IA
            </Link>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <p className="hero-stat-value">{stat.value}</p>
                <p className="hero-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="profile">
          <Cloth
            name={FIRST_NAME + LAST_NAME}
            accentFrom={FIRST_NAME.length}
            active={active}
            onActivate={setActive}
          />
          <PictureSlot
            className="profile-photo"
            src={photos.profile}
            label="Portrait de Souleymane BA"
          />
        </div>
      </div>

      <p className="hero-note">
        Ce pagne est mon nom : douze bandes, une par lettre. Les motifs s’inspirent du tissage manjak
        du Sénégal et des frises des cases du Fouta Djallon, en Guinée.
      </p>
    </section>
  )
}

export default Hero

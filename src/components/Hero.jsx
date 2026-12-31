import KoraIcon from './KoraIcon'
import { Link } from 'react-router'
import PictureSlot from './PictureSlot'
import symbole from '../assets/favicon.svg'
import { photos, stats } from '../data/profile'
import './Hero.css'

function Profile3D() {
  return (
    <div className="profile">
      <div className="orbit orbit-large">
        <div className="orbit-ring">
          <span className="orbit-dot" />
        </div>
      </div>
      <div className="orbit orbit-small">
        <div className="orbit-ring" />
      </div>

      <div className="profile-card">
        <PictureSlot className="profile-photo" src={photos.profile} label="Portrait de Souleymane BA" />

        <div className="profile-caption surface">
          <div>
            <p className="profile-name">Souleymane BA</p>
            <p className="profile-role">Full stack · IA · UI/UX</p>
          </div>
          <span className="dot" />
        </div>

        <div className="tag tag-fullstack">
          <div className="tag-body surface float-a">⟨/⟩ Full stack</div>
        </div>
        <div className="tag tag-ia">
          <div className="tag-body surface float-b">
            <span className="tag-dot" />
            <span>
              IA<span className="desktop-only"> générative</span>
            </span>
          </div>
        </div>
        <div className="tag tag-design">
          <div className="tag-body surface float-b">
            <span>
              UI / UX<span className="desktop-only"> design</span>
            </span>
          </div>
        </div>
        <div className="tag tag-logo">
          <img className="tag-logo-image float-a" src={symbole} alt="" />
        </div>
      </div>
    </div>
  )
}

function Hero() {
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

          <h1 className="hero-title">
            Souleymane
            <br />
            <span className="accent">BA.</span>
          </h1>

          <p className="hero-role">
            Développeur
            <span className="roll-window">
              <span className="roll">
                <span>full stack</span>
                <span>IA</span>
                <span>
                  <span className="desktop-only">&amp; designer UI/UX</span>
                  <span className="mobile-only">UI / UX</span>
                </span>
                <span>full stack</span>
              </span>
            </span>
          </p>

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

        <Profile3D />
      </div>

      <div className="hero-scroll">
        Faites défiler
        <span className="hero-scroll-track">
          <span className="hero-scroll-drop" />
        </span>
      </div>
    </section>
  )
}

export default Hero

import Band from './Band'
import PictureSlot from './PictureSlot'
import { cvUrl, journey, photos } from '../data/profile'
import './About.css'

function JourneyStep({ step }) {
  return (
    <li className={step.current ? 'step step-current' : 'step'}>
      <span className={step.current ? 'step-dot' : 'step-dot'} />
      <div className="step-card surface">
        <p className="step-meta">
          <span className="accent">{step.date}</span>
          <span>{step.place}</span>
        </p>
        <h3 className="step-title">{step.title}</h3>
        <p className="step-text">{step.text}</p>
        {step.tags && (
          <div className="step-tags">
            {step.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

function About() {
  return (
    <section id="parcours" className="about">
      <div className="about-intro">
        <p className="section-label">À propos</p>
        <h2 className="about-title">Un parcours, corde après corde.</h2>
        <p className="about-text">
          Je m’adapte facilement, aux technologies comme aux lieux. Je viens d’un bac littéraire et
          je travaille aujourd’hui avec Vue.js, React, React Native et Django. Nouvel outil,
          nouvelle équipe ou nouvel endroit : je prends vite mes repères. Je parle français et
          wolof.
        </p>
        <PictureSlot
          className="about-photo"
          src={photos.work}
          label="Souleymane BA devant son ordinateur"
        />
        <a href={cvUrl} download className="about-cv surface btn">
          Télécharger mon CV{' '}
          <span className="accent" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>

      <div className="journey">
        <Band text="A" cell={3} vertical className="journey-line" />
        <Band text="A" cell={3} vertical className="journey-line journey-progress" />
        <ol className="journey-list">
          {journey.map((step) => (
            <JourneyStep key={step.title} step={step} />
          ))}
        </ol>
      </div>
    </section>
  )
}

export default About

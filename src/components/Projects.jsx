import { useState } from 'react'
import PictureSlot from './PictureSlot'
import { categories, clinicScreens, mimosyAgents, projects } from '../data/projects'
import './Projects.css'

const PAGE_SIZE = 6

function FeaturedCard({ project }) {
  return (
    <a href={project.url} className="featured-card tilt" target="_blank" rel="noreferrer">
      <PictureSlot
        className="featured-picture"
        src={project.image}
        label={`Capture d’écran de ${project.title}`}
      />
      <div className="featured-caption surface">
        <div>
          <h3>{project.title}</h3>
          <p>{project.text}</p>
          <p className="featured-stack">{project.stack}</p>
        </div>
        <span className="featured-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </a>
  )
}

function MimosyDetail() {
  return (
    <div className="detail">
      <div>
        <h3>Mimosy en détail</h3>
        <p>
          Beaucoup de bons artisans ne sont pas à l’aise avec les formulaires. J’ai donc conçu des
          assistants IA qui les accompagnent, de l’inscription à l’entretien.
        </p>
      </div>
      <dl>
        {mimosyAgents.map((agent) => (
          <div key={agent.name} className="detail-agent">
            <dt>
              {agent.name}
              <span>{agent.role}</span>
            </dt>
            <dd>{agent.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Screens({ screens, type }) {
  return (
    <div className={`screens screens-${type}`}>
      {screens.map((screen) => (
        <figure key={screen.title}>
          <img src={screen.image} alt={`Maquette : ${screen.title}`} loading="lazy" />
          <figcaption>{screen.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function ClinicDetail() {
  return (
    <div className="clinic">
      <div className="clinic-intro">
        <h3>La clinique en détail</h3>
        <div>
          <p>
            Le patient choisit sa plage et réserve en ligne. Le thérapeute rédige ses notes et suit
            les exercices. L’assistant répond aux questions pratiques, ne pose jamais de diagnostic
            et renvoie vers le 911 en cas d’urgence.
          </p>
          <p>
            Le site est en ligne. L’application mobile est en cours de développement : voici les
            maquettes du projet.
          </p>
        </div>
      </div>
      <Screens screens={clinicScreens.web} type="web" />
      <Screens screens={clinicScreens.mobile} type="mobile" />
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <a href={project.url} className="project-card tilt" target="_blank" rel="noreferrer">
      <div className="project-visual">
        {project.image ? (
          <img src={project.image} alt={`Capture d’écran de ${project.title}`} loading="lazy" />
        ) : (
          <span className="project-number" aria-hidden="true">
            {project.number}
          </span>
        )}
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-text">{project.text}</p>
        <p className="project-stack">{project.stack}</p>
      </div>
    </a>
  )
}

function ProjectRow({ project }) {
  return (
    <a href={project.url} className="project-row link" target="_blank" rel="noreferrer">
      <span className="row-number">{project.number}</span>
      <span className="row-title">{project.title}</span>
      <span className="row-text">{project.text}</span>
      <span className="row-category">{project.category}</span>
      <span aria-hidden="true">↗</span>
    </a>
  )
}

function Projects() {
  const [filter, setFilter] = useState('Tous')
  const [view, setView] = useState('grid')
  const [limit, setLimit] = useState(PAGE_SIZE)

  const filtered =
    filter === 'Tous' ? projects : projects.filter((project) => project.category === filter)
  // Les vedettes ont leur grande carte ; la grille ne les répète pas.
  const showFeatured = filter === 'Tous' && view === 'grid'
  const featured = showFeatured ? filtered.filter((project) => project.featured) : []
  const others = showFeatured ? filtered.filter((project) => !project.featured) : filtered
  const shown = others.slice(0, limit)
  const shownCount = featured.length + shown.length

  function pickFilter(category) {
    setFilter(category)
    setLimit(PAGE_SIZE)
  }

  return (
    <section id="projets" className="projects">
      <div className="projects-head">
        <div>
          <p className="section-label">Projets</p>
          <h2 className="projects-title">
            Travaux choisis<sup>({String(projects.length).padStart(2, '0')})</sup>
          </h2>
        </div>

        <div className="projects-controls">
          <div className="segmented surface" role="group" aria-label="Filtrer les projets">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => pickFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="segmented segmented-icons surface" role="group" aria-label="Affichage">
            <button
              type="button"
              aria-label="Vue en grille"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="4" y="4" width="7" height="7" rx="1.5" />
                <rect x="13" y="4" width="7" height="7" rx="1.5" />
                <rect x="4" y="13" width="7" height="7" rx="1.5" />
                <rect x="13" y="13" width="7" height="7" rx="1.5" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Vue en liste"
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {featured.length > 0 && (
        <div className="featured">
          {featured.map((project) => (
            <FeaturedCard key={project.number} project={project} />
          ))}
        </div>
      )}

      {showFeatured && <MimosyDetail />}
      {showFeatured && <ClinicDetail />}

      {view === 'grid' ? (
        <div className="projects-grid">
          {shown.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      ) : (
        <div className="projects-list surface">
          {shown.map((project) => (
            <ProjectRow key={project.number} project={project} />
          ))}
        </div>
      )}

      <div className="projects-foot">
        <p>
          {shownCount} sur {filtered.length} {filtered.length > 1 ? 'projets affichés' : 'projet affiché'}
        </p>
        {others.length > limit && (
          <button
            type="button"
            className="projects-more surface btn"
            onClick={() => setLimit(limit + PAGE_SIZE)}
          >
            Afficher plus de projets
          </button>
        )}
      </div>
    </section>
  )
}

export default Projects

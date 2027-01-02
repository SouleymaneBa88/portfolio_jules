import { Link, useSearchParams } from 'react-router'
import Band from './Band'
import { categories, projects } from '../data/projects'
import './Projects.css'

const PAGE_SIZES = { grille: 2, liste: 6 }
const DEFAULTS = { categorie: 'Tous', vue: 'grille', page: 1 }

function FeaturedCard({ project }) {
  return (
    <Link to={`/projets/${project.slug}`} className="featured-card">
      <img
        className="featured-picture"
        src={project.image}
        alt={`Capture d’écran de ${project.title}`}
      />
      <Band text={project.title.slice(0, 2)} className="featured-band" />
      <div className="featured-caption surface">
        <div>
          <h3>{project.title}</h3>
          <p>{project.text}</p>
          <p className="featured-stack">{project.stack}</p>
        </div>
        <span className="more">Voir plus</span>
      </div>
    </Link>
  )
}

function ProjectRow({ project }) {
  return (
    <Link to={`/projets/${project.slug}`} className="project-row link">
      <span className="row-number">{project.number}</span>
      <span className="row-title">{project.title}</span>
      <span className="row-text">{project.text}</span>
      <span className="row-category">{project.category}</span>
      <span className="more">Voir plus</span>
    </Link>
  )
}

function Pagination({ page, pageCount, onChange }) {
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)

  return (
    <nav className="pagination" aria-label="Pages de projets">
      <button
        type="button"
        aria-label="Page précédente"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        ←
      </button>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        aria-label="Page suivante"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        →
      </button>
    </nav>
  )
}

function Projects() {
  // Filtre, vue et page sont dans l'adresse : le bouton Retour les retrouve.
  const [params, setParams] = useSearchParams()
  const filter = categories.includes(params.get('categorie')) ? params.get('categorie') : 'Tous'
  const view = params.get('vue') === 'liste' ? 'liste' : 'grille'

  const filtered =
    filter === 'Tous' ? projects : projects.filter((project) => project.category === filter)
  const pageSize = PAGE_SIZES[view]
  const pageCount = Math.ceil(filtered.length / pageSize)
  const page = Math.min(Math.max(Math.trunc(Number(params.get('page'))) || 1, 1), pageCount)
  const first = (page - 1) * pageSize
  const shown = filtered.slice(first, first + pageSize)

  function update(changes) {
    const next = { categorie: filter, vue: view, page, ...changes }
    const entries = Object.entries(next).filter(([name, value]) => value !== DEFAULTS[name])
    setParams(Object.fromEntries(entries), { replace: true, state: { keepScroll: true } })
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
                onClick={() => update({ categorie: category, page: 1 })}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="segmented segmented-icons surface" role="group" aria-label="Affichage">
            <button
              type="button"
              aria-label="Vue en grille"
              aria-pressed={view === 'grille'}
              onClick={() => update({ vue: 'grille', page: 1 })}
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
              aria-pressed={view === 'liste'}
              onClick={() => update({ vue: 'liste', page: 1 })}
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

      {view === 'grille' ? (
        <div className="featured">
          {shown.map((project) => (
            <FeaturedCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="projects-list surface">
          {shown.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      )}

      <div className="projects-foot">
        {pageCount > 1 && (
          <Pagination
            page={page}
            pageCount={pageCount}
            onChange={(number) => update({ page: number })}
          />
        )}
        <p>
          {pageCount > 1
            ? `Projets ${first + 1} à ${first + shown.length} sur ${filtered.length}`
            : `${filtered.length} ${filtered.length > 1 ? 'projets' : 'projet'}`}
        </p>
      </div>
    </section>
  )
}

export default Projects

import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import Band from '../components/Band'
import { projects } from '../data/projects'
import NotFound from './NotFound'
import './ProjectPage.css'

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

function ProjectNav({ index }) {
  const previous = projects[index - 1]
  const next = projects[index + 1]

  return (
    <nav className="project-nav" aria-label="Autres projets">
      {previous ? (
        <Link to={`/projets/${previous.slug}`} className="link">
          <span>← Projet précédent</span>
          {previous.title}
        </Link>
      ) : (
        <div />
      )}
      <p>
        {index + 1} sur {projects.length}
      </p>
      {next ? (
        <Link to={`/projets/${next.slug}`} className="project-nav-next link">
          <span>Projet suivant →</span>
          {next.title}
        </Link>
      ) : (
        <div />
      )}
    </nav>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]

  useEffect(() => {
    if (project) document.title = `${project.title} | Souleymane BA`
  }, [project])

  if (!project) return <NotFound />

  return (
    <main className="project-page">
      <Link to="/#projets" className="project-back link">
        ← Tous les projets
      </Link>

      <div className="project-head">
        <div>
          <h1>{project.title}</h1>
          <p className="project-lead">{project.description}</p>
          <a href={project.url} className="project-site btn" target="_blank" rel="noreferrer">
            Voir le site <span aria-hidden="true">↗</span>
          </a>
        </div>
        <dl className="project-facts">
          <div>
            <dt>Type</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>Technologies</dt>
            <dd>{project.stack}</dd>
          </div>
          <div>
            <dt>État</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
      </div>

      <Band text={project.title.slice(0, 3)} className="bands-scroll project-band" />
      <img
        className="project-cover"
        src={project.image}
        alt={`Capture d’écran de ${project.title}`}
      />

      <section className="project-features">
        <h2>{project.featuresTitle}</h2>
        <dl>
          {project.features.map((feature) => (
            <div key={feature.title}>
              <dt>{feature.title}</dt>
              <dd>{feature.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.screens && (
        <section className="project-screens">
          <h2>Les maquettes</h2>
          <Screens screens={project.screens.web} type="web" />
          <Screens screens={project.screens.mobile} type="mobile" />
        </section>
      )}

      <ProjectNav index={index} />
    </main>
  )
}

export default ProjectPage

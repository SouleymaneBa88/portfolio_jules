import { useEffect } from 'react'
import { Link } from 'react-router'
import './ProjectPage.css'

function NotFound() {
  useEffect(() => {
    document.title = 'Page introuvable | Souleymane BA'
  }, [])

  return (
    <main className="project-page">
      <h1>Page introuvable</h1>
      <p className="project-lead">Cette adresse ne correspond à aucune page du portfolio.</p>
      <Link to="/#projets" className="project-site btn">
        Voir mes projets
      </Link>
    </main>
  )
}

export default NotFound

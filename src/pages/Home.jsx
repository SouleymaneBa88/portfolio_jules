import { useEffect } from 'react'
import Hero from '../components/Hero'
import Band from '../components/Band'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Griot from '../components/Griot'

function Home() {
  useEffect(() => {
    document.title = 'Souleymane BA, développeur full stack'
  }, [])

  return (
    <>
      <Hero />
      <Band text="BA" cell={5} className="bands-scroll home-frieze" />
      <About />
      <Skills />
      <Projects />
      <Griot />
    </>
  )
}

export default Home

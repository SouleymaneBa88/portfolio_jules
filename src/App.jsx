import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Griot from './components/Griot'
import Contact from './components/Contact'
import GriotButton from './components/GriotButton'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="page">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Griot />
      <Contact theme={theme} />
      <GriotButton />
    </div>
  )
}

export default App

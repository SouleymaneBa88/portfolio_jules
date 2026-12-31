import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Position de défilement de chaque page visitée, pour le bouton Retour.
const positions = new Map()

function ScrollManager() {
  const { key, hash, state } = useLocation()
  const type = useNavigationType()

  useLayoutEffect(() => {
    if (type === 'POP' && positions.has(key)) {
      window.scrollTo(0, positions.get(key))
    } else if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    } else if (type !== 'POP' && !state?.keepScroll) {
      window.scrollTo(0, 0)
    }

    const save = () => positions.set(key, window.scrollY)
    save()
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key, hash, state, type])

  return null
}

export default ScrollManager

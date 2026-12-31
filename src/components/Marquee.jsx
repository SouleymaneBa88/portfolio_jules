import KoraIcon from './KoraIcon'
import { keywords } from '../data/profile'
import './Marquee.css'

function Marquee() {
  // La liste est doublée pour que la boucle soit sans coupure.
  const words = [...keywords, ...keywords]

  return (
    <div className="marquee">
      <div className="marquee-track">
        {words.map((word, i) => (
          <span key={i} className="marquee-word" aria-hidden={i >= keywords.length}>
            {word}
            <KoraIcon width={22} height={20} />
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee

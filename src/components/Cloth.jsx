import { FixedBand } from './Band'
import { lettersOf } from '../lib/weave'
import './Cloth.css'

const WIDTH = 96
const WARP_THREADS = 48
const WARP_GROUPS = 6

// Fils de chaîne laissés libres sous le tissu : ils grandissent par groupes,
// comme les six cordes du logo.
function LooseThreads() {
  const gap = WIDTH / WARP_THREADS
  return (
    <svg className="cloth-threads" viewBox={`0 0 ${WIDTH} 18`} aria-hidden="true">
      {Array.from({ length: WARP_THREADS }, (_, i) => {
        const group = Math.floor((i * WARP_GROUPS) / WARP_THREADS)
        return (
          <line
            key={i}
            className={group === WARP_GROUPS - 1 ? 'cloth-thread-last' : undefined}
            x1={(i + 0.5) * gap}
            x2={(i + 0.5) * gap}
            y1="0"
            y2={5 + group * 2.4}
          />
        )
      })}
    </svg>
  )
}

// Le pagne : une bande par lettre du nom. `accentFrom` est la première bande verte.
function Cloth({ name, accentFrom, active, onActivate }) {
  return (
    <div className={active === null ? 'cloth' : 'cloth cloth-focus'}>
      <div className="cloth-bands">
        {lettersOf(name).map((letter, i) => (
          <div
            key={i}
            className={[
              'cloth-band',
              i >= accentFrom && 'cloth-band-accent',
              i === active && 'cloth-band-active',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ '--i': i }}
            onPointerEnter={() => onActivate(i)}
            onPointerLeave={() => onActivate(null)}
          >
            <FixedBand letter={letter} width={WIDTH} />
            <span className="cloth-shuttle" />
          </div>
        ))}
      </div>
      <LooseThreads />
    </div>
  )
}

export default Cloth

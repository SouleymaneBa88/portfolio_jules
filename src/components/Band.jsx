import { useId } from 'react'
import { bandOf, drawBand, lettersOf } from '../lib/weave'
import './Band.css'

// Un fil = un trait, avec un petit espace entre deux fils.
function Threads({ d }) {
  return <path d={d} fill="none" stroke="currentColor" strokeWidth="0.72" strokeDasharray="0.84 0.16" />
}

// Bande de largeur fixe, comptée en fils.
export function FixedBand({ letter, width }) {
  const band = bandOf(letter)
  return (
    <svg className="band" viewBox={`0 0 ${width} ${band.height + 3}`} aria-hidden="true">
      <g transform="translate(0 2)">
        <Threads d={`M0 -1.5h${width}${drawBand(band, width)}`} />
      </g>
    </svg>
  )
}

function RepeatedBand({ letter, cell, vertical }) {
  const id = useId()
  const band = bandOf(letter)
  const thickness = band.height * cell
  const transform = vertical
    ? `translate(${thickness} 0) rotate(90) scale(${cell})`
    : `scale(${cell})`

  return (
    <svg
      className="band"
      width={vertical ? thickness : '100%'}
      height={vertical ? '100%' : thickness}
      aria-hidden="true"
    >
      <pattern
        id={id}
        width={band.period}
        height={band.height}
        patternUnits="userSpaceOnUse"
        patternTransform={transform}
      >
        <Threads d={drawBand(band, band.period)} />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

// Une bande par lettre, sur toute la place disponible.
function Band({ text, cell = 4, vertical = false, className = '' }) {
  return (
    <div className={`bands ${vertical ? 'bands-vertical' : ''} ${className}`}>
      {lettersOf(text).map((letter, i) => (
        <RepeatedBand key={i} letter={letter} cell={cell} vertical={vertical} />
      ))}
    </div>
  )
}

export default Band

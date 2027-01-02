import { useRef, useState } from 'react'
import { bandOf, drawBand } from '../lib/weave'
import './Kora.css'

// Hauteur de chaque corde, comme sur le logo, et sa note en hertz.
const strings = [
  { height: 17, note: 174.61 },
  { height: 33, note: 220 },
  { height: 50, note: 261.63 },
  { height: 67, note: 293.66 },
  { height: 83, note: 349.23 },
  { height: 100, note: 440 },
]

// Corde pincée (Karplus-Strong) : un bruit bref qui s'adoucit à chaque tour.
function pluck(audio, frequency) {
  const rate = audio.sampleRate
  const buffer = audio.createBuffer(1, rate * 1.6, rate)
  const samples = buffer.getChannelData(0)
  const loop = Math.round(rate / frequency)
  for (let i = 0; i < samples.length; i++) {
    samples[i] =
      i < loop
        ? Math.random() * 2 - 1
        : 0.497 * (samples[i - loop] + samples[Math.max(i - loop - 1, 0)])
  }
  const source = audio.createBufferSource()
  const volume = audio.createGain()
  volume.gain.value = 0.25
  source.buffer = buffer
  source.connect(volume).connect(audio.destination)
  source.start()
}

// La calebasse est gravée avec les bandes B et A.
function Calabash() {
  const moon = bandOf('B')
  const triangle = bandOf('A')
  return (
    <svg className="kora-calabash" viewBox="0 0 70 33" aria-hidden="true">
      <clipPath id="calebasse">
        <path d="M4 0h62a31 31 0 0 1-62 0z" />
      </clipPath>
      <g clipPath="url(#calebasse)">
        <rect width="70" height="33" fill="currentColor" />
        <g className="kora-engraving" transform="translate(-1 3) scale(0.75)">
          <path d={drawBand(moon, 96)} />
          <path d={drawBand(triangle, 96)} transform="translate(0 15)" />
        </g>
      </g>
    </svg>
  )
}

function Kora({ thinking }) {
  const audio = useRef(null)
  const [played, setPlayed] = useState({})

  function play(i) {
    audio.current ??= new AudioContext()
    audio.current.resume()
    pluck(audio.current, strings[i].note)
    setPlayed((counts) => ({ ...counts, [i]: (counts[i] ?? 0) + 1 }))
  }

  return (
    <div className={thinking ? 'kora kora-thinking' : 'kora'}>
      <div className="kora-strings" role="group" aria-label="Kora : touchez une corde pour l’entendre">
        {strings.map((string, i) => (
          <button
            key={string.note}
            type="button"
            className="kora-string"
            aria-label={`Corde ${i + 1}`}
            onClick={() => play(i)}
          >
            {/* La clé change à chaque note pour relancer la vibration. */}
            <span
              key={played[i] ?? 0}
              className={played[i] ? 'kora-played' : undefined}
              style={{ height: `${string.height}%`, '--i': i }}
            />
          </button>
        ))}
      </div>
      <Calabash />
    </div>
  )
}

export default Kora

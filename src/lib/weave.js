// Chaque lettre est une bande de tissu. Les motifs reprennent ceux des pagnes
// manjak du Sénégal et des frises murales du Fouta Djallon, en Guinée.
// Une bande se répète en largeur ; une case allumée est un fil visible.

const LETTERS = 'AESINTRULOMDPCVQFBGHJXYZKW'
const PERIODS = [16, 12, 24, 16]

// dx : distance au centre du motif. edge : distance au bord du motif.
const motifs = [
  // Triangle évidé
  ({ dx, y, h }) => dx <= y + 0.5 && !(y < h - 1 && dx <= y - h * 0.45),
  // Croissant posé, avec son étoile, et un petit losange entre deux croissants
  ({ dx, y, h, middle, edge }) => {
    const radius = h / 2
    const moon =
      Math.hypot(dx, y - middle) <= radius && Math.hypot(dx, y - middle + radius * 0.6) > radius * 0.78
    const star = dx < 1 && Math.abs(y - middle + radius * 0.45) <= 0.6
    return moon || star || edge + Math.abs(y - middle) <= 2
  },
  // Losanges emboîtés
  ({ dx, y, middle }) => Math.floor((dx + 2 * Math.abs(y - middle)) / 3) % 2 === 0,
  // Pyramides en escalier, face à face
  ({ dx, y, h, middle }) => {
    const step = Math.floor(Math.min(y, h - 1 - y))
    return Math.floor(dx / 2) <= step && !(dx < 2 && Math.abs(y - middle) < 1)
  },
  // Sablier, losange entre deux
  ({ dx, y, middle, edge }) => dx <= Math.abs(y - middle) * 1.25 + 0.2 || edge + Math.abs(y - middle) <= 2,
  // Croix en escalier
  ({ dx, y, middle, edge }) => {
    const dy = Math.abs(y - middle)
    return (dx < 1 && dy < 4) || (dy < 1 && dx < 4) || (dx < 2 && dy < 2) || edge + dy <= 1.5
  },
  // Chevrons
  ({ dx, y }) => (Math.floor(dx) + y) % 4 < 2,
  // Ligne brisée, avec un point dans chaque creux
  ({ dx, y, h, period, edge }) => {
    const line = (dx * (h - 1)) / (period / 2 - 0.5)
    return Math.abs(y - line) <= 0.9 || (dx < 1.5 && y >= h - 2) || (edge < 1.5 && y < 2)
  },
]

export function lettersOf(text) {
  return [...text.normalize('NFD').toUpperCase()].filter((letter) => LETTERS.includes(letter))
}

export function bandOf(letter) {
  const rank = LETTERS.indexOf(letter)
  const period = PERIODS[Math.floor(rank / motifs.length)]
  const height = period / 2
  const motif = motifs[rank % motifs.length]
  const center = (period - 1) / 2

  function isVisible(x, y) {
    const dx = Math.abs((x % period) - center)
    return motif({ dx, y, h: height, period, middle: (height - 1) / 2, edge: period / 2 - dx })
  }
  return { period, height, isVisible }
}

// Trace une bande en lignes horizontales : une ligne par rangée de fils visibles.
export function drawBand({ height, isVisible }, width) {
  let path = ''
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!isVisible(x, y)) continue
      const start = x
      while (x + 1 < width && isVisible(x + 1, y)) x++
      path += `M${start} ${y + 0.5}h${x - start + 1}`
    }
  }
  return path
}

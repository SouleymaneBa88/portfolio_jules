import captureAgriMeteo from '../assets/projet-agrimeteo.jpg'
import captureMimosy from '../assets/projet-mimosy.jpg'
import captureSunuIdee from '../assets/projet-sunu-idee.jpg'

// featured : grande carte. Sans image, la carte affiche son numéro.
const list = [
  {
    title: 'Mimosy',
    category: 'Full stack',
    text: 'Trouver un prestataire de confiance au Sénégal. Une IA aide chaque prestataire à remplir son profil, une autre lui fait passer un entretien vocal.',
    stack: 'Vue · Tailwind CSS · Django REST · PostgreSQL · Docker',
    url: 'https://mimosy-plateforme-front.vercel.app/',
    image: captureMimosy,
    featured: true,
  },
  {
    title: 'AgriMétéo',
    category: 'Front-end',
    text: 'Une carte du Sénégal où chaque région donne sa météo et son risque agricole, noté sur 100.',
    stack: 'Vue · Chart.js · OpenWeatherMap',
    url: 'https://agrimeteo.netlify.app/',
    image: captureAgriMeteo,
    featured: true,
  },
  {
    title: 'Sunu-Idée',
    category: 'Front-end',
    text: 'Chaque membre de la promo propose ses idées sans donner son nom.',
    stack: 'JavaScript · Tailwind CSS · Supabase',
    url: 'https://sunu-idee-rouge.vercel.app/',
    image: captureSunuIdee,
    featured: true,
  },
]

// Présentés sous les grandes cartes, dans « Mimosy en détail ».
export const mimosyAgents = [
  {
    name: 'Aby',
    role: 'Complète le profil',
    text: 'Elle accompagne le prestataire avec des questions courtes et remplit son profil professionnel à partir de ses réponses.',
  },
  {
    name: 'Fassa',
    role: 'Fait passer l’entretien',
    text: 'Elle mène un entretien vocal de cinq minutes maximum, puis rédige un rapport. La décision revient toujours à un administrateur.',
  },
  {
    name: 'Mimo',
    role: 'Guide le client',
    text: 'Il comprend le besoin par texte, voix ou photo et propose jusqu’à trois prestataires réels de la plateforme.',
  },
]

export const projects = list.map((project, i) => ({
  ...project,
  number: String(i + 1).padStart(2, '0'),
}))

export const categories = ['Tous', ...new Set(projects.map((project) => project.category))]

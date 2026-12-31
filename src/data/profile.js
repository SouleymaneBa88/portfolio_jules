import photoProfil from '../assets/photo-profil.jpg'
import photoTravail from '../assets/photo-travail.jpg'

export const stats = [
  { value: '4', label: 'projets en ligne' },
  { value: '3', label: 'agents IA dans Mimosy' },
  { value: '1', label: 'formation en cours' },
]

export const photos = {
  profile: photoProfil,
  work: photoTravail,
}

// Le fichier se trouve dans le dossier public.
export const cvUrl = '/cv-souleymane-ba.pdf'

export const contact = {
  email: 'basouleymane2180@gmail.com',
}

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/souleymane-ba-622716429/' },
  { label: 'GitHub', url: 'https://github.com/SouleymaneBa88' },
]

export const keywords = [
  'React',
  'React Native',
  'Vue.js',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'Intelligence artificielle',
]

export const journey = [
  {
    date: '2023',
    place: 'Sénégal',
    title: 'Baccalauréat, série L2',
    text: 'Un bac littéraire, avant de choisir le développement.',
  },
  {
    date: '2025 à 2026',
    place: 'Simplon Sénégal',
    title: 'CPS développement web, mobile et IA',
    text: 'Promotion 9. J’y ai notamment réalisé un gestionnaire d’idées avec classement par IA.',
  },
  {
    date: '2025 à 2026',
    place: 'Dakar',
    title: 'Fondateur et développeur de Mimosy',
    text: 'Je construis la plateforme de bout en bout : interface Vue.js, API Django, messagerie en temps réel, paiement et agents IA.',
  },
  {
    date: '2025 à 2026',
    place: 'Coursera',
    title: 'CPS IBM en intelligence artificielle',
    text: 'Formation terminée. J’y ai renforcé mes bases en IA pour mieux l’intégrer aux applications que je développe.',
  },
  {
    date: 'Depuis 2024',
    place: 'Université Cheikh Hamidou Kane',
    title: 'Licence en développement web et mobile',
    text: 'Formation universitaire, toujours en cours.',
    current: true,
  },
]

import captureAgriMeteo from '../assets/projet-agrimeteo.jpg'
import mobileAccueil from '../assets/clinique-mobile-accueil.jpg'
import mobileAssistant from '../assets/clinique-mobile-assistant.jpg'
import mobileExercices from '../assets/clinique-mobile-exercices.jpg'
import mobileSeance from '../assets/clinique-mobile-seance.jpg'
import portailPatient from '../assets/clinique-portail.jpg'
import espaceTherapeute from '../assets/clinique-therapeute.jpg'
import captureClinique from '../assets/projet-clinique.jpg'
import captureMimosy from '../assets/projet-mimosy.jpg'
import captureSunuIdee from '../assets/projet-sunu-idee.jpg'

// text : carte de l'accueil. Le reste s'affiche sur la page du projet.
const list = [
  {
    slug: 'mimosy',
    title: 'Mimosy',
    category: 'Full stack',
    text: 'Trouver un prestataire de confiance au Sénégal. Une IA aide chaque prestataire à remplir son profil, une autre lui fait passer un entretien vocal.',
    stack: 'Vue · Tailwind CSS · Django REST · PostgreSQL · Docker',
    url: 'https://mimosy-plateforme-front.vercel.app/',
    image: captureMimosy,
    status: 'En ligne',
    description:
      'Mimosy relie les particuliers et les prestataires de services au Sénégal. Beaucoup de bons artisans ne sont pas à l’aise avec les formulaires. J’ai donc conçu des assistants IA qui les accompagnent, de l’inscription à l’entretien.',
    featuresTitle: 'Trois agents IA et une plateforme complète',
    features: [
      {
        title: 'Aby, le profil',
        text: 'Elle accompagne le prestataire avec des questions courtes et remplit son profil professionnel à partir de ses réponses.',
      },
      {
        title: 'Fassa, l’entretien',
        text: 'Elle mène un entretien vocal de cinq minutes maximum, puis rédige un rapport. La décision revient toujours à un administrateur.',
      },
      {
        title: 'Mimo, le client',
        text: 'Il comprend le besoin par texte, voix ou photo et propose jusqu’à trois prestataires réels de la plateforme.',
      },
      {
        title: 'La plateforme',
        text: 'Authentification JWT, messagerie en temps réel et paiement, sur une API Django REST Framework.',
      },
    ],
  },
  {
    slug: 'clinique-physio',
    // \u2060 empêche de couper « Mont-Royal » en fin de ligne.
    title: 'Clinique Physio Mont-\u2060Royal',
    category: 'Full stack',
    text: 'Réservation en ligne et portail patient pour une clinique de physiothérapie fictive de Montréal.',
    stack: 'React · React Native · FastAPI · PostgreSQL · Stripe',
    url: 'https://clinique-physio-tawny.vercel.app/',
    image: captureClinique,
    status: 'Site en ligne, application mobile en cours de développement',
    description:
      'Réservation en ligne et portail patient pour une clinique de physiothérapie fictive de Montréal. Un seul serveur alimente le site, l’application mobile et l’application de bureau.',
    featuresTitle: 'Ce que fait le site',
    features: [
      {
        title: 'Réservation',
        text: 'Le patient choisit sa plage et réserve en ligne. Le dépôt passe par Stripe, en mode test.',
      },
      {
        title: 'Espace thérapeute',
        text: 'Le thérapeute rédige ses notes, qui sont chiffrées, et suit les exercices de ses patients.',
      },
      {
        title: 'Assistant',
        text: 'Il répond aux questions pratiques, ne pose jamais de diagnostic et renvoie vers le 911 en cas d’urgence.',
      },
      {
        title: 'Administration',
        text: 'Gestion des services, du personnel, des salles et des rapports.',
      },
    ],
    screens: {
      web: [
        { title: 'Portail du patient', image: portailPatient },
        { title: 'Notes du thérapeute', image: espaceTherapeute },
      ],
      mobile: [
        { title: 'Accueil', image: mobileAccueil },
        { title: 'Programme du jour', image: mobileExercices },
        { title: 'Séance guidée', image: mobileSeance },
        { title: 'Assistant', image: mobileAssistant },
      ],
    },
  },
  {
    slug: 'agrimeteo',
    title: 'AgriMétéo',
    category: 'Front-end',
    text: 'Une carte du Sénégal où chaque région donne sa météo et son risque agricole, noté sur 100.',
    stack: 'Vue · Chart.js · OpenWeatherMap',
    url: 'https://agrimeteo.netlify.app/',
    image: captureAgriMeteo,
    status: 'En ligne',
    description:
      'Une carte interactive du Sénégal pour lire la météo d’une région et comprendre tout de suite ce qu’elle change pour les cultures.',
    featuresTitle: 'Ce que fait l’application',
    features: [
      {
        title: 'Carte des régions',
        text: 'Un clic sur une région affiche ses conditions météo.',
      },
      {
        title: 'Risque agricole',
        text: 'Les données météo sont résumées en un score sur 100.',
      },
      {
        title: 'Prochains jours',
        text: 'L’évolution du risque se lit sur un graphique.',
      },
    ],
  },
  {
    slug: 'sunu-idee',
    title: 'Sunu-Idée',
    category: 'Front-end',
    text: 'Chaque membre de la promo propose ses idées sans donner son nom.',
    stack: 'JavaScript · Tailwind CSS · Supabase',
    url: 'https://sunu-idee-rouge.vercel.app/',
    image: captureSunuIdee,
    status: 'En ligne',
    description:
      'Une boîte à idées pour la promotion : chacun propose une idée sans donner son nom, et tout le monde peut la lire.',
    featuresTitle: 'Ce que fait l’application',
    features: [
      {
        title: 'Idées anonymes',
        text: 'On publie un titre et une description, sans créer de compte.',
      },
      {
        title: 'Catégories',
        text: 'Pédagogie, événement, amélioration ou campus : chaque idée est classée.',
      },
      {
        title: 'Recherche',
        text: 'Un champ de recherche et des filtres retrouvent une idée rapidement.',
      },
    ],
  },
]

export const projects = list.map((project, i) => ({
  ...project,
  number: String(i + 1).padStart(2, '0'),
}))

export const categories = ['Tous', ...new Set(projects.map((project) => project.category))]

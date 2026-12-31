export const greeting = {
  from: 'bot',
  text: 'Bonjour, je suis le Griot. Je raconte le travail de Souleymane : ses projets, sa stack, sa façon de travailler. Que voulez-vous savoir ?',
  sources: [],
}

// Questions proposées. Le texte écrit ici sert de secours si l'IA est indisponible.
export const questions = [
  {
    label: 'Quelle est ta stack ?',
    text: 'Front-end : React, Vue.js et Tailwind CSS. Mobile : React Native. Back-end : Python, Django REST Framework et FastAPI. Données : PostgreSQL, MySQL, Supabase et Neon.',
    sources: ['Compétences', 'CV'],
  },
  {
    label: 'As-tu déjà intégré de l’IA ?',
    text: 'Oui. Dans Mimosy, Aby aide le prestataire à compléter son profil, Fassa lui fait passer un entretien vocal et rédige un rapport, et Mimo guide le client vers le bon prestataire.',
    sources: ['Projets', 'CV'],
  },
  {
    label: 'Comment travailles-tu ?',
    text: 'J’analyse le besoin, je maquette et je prototype l’interface, puis je développe et je livre la solution de bout en bout.',
    sources: ['CV'],
  },
  {
    label: 'Es-tu disponible ?',
    text: 'Le plus simple est de lui écrire depuis la section Contact : il répond personnellement.',
    sources: ['Contact'],
  },
]

// Affiché pour une question libre quand l'IA est indisponible.
export const fallback = {
  text: 'Je ne peux pas répondre pour le moment. Réessayez dans un instant, ou écrivez à Souleymane depuis la section Contact.',
  sources: [],
}

// Tout ce que le Griot a le droit de savoir. Chaque rubrique est une source
// qu'il peut citer. Ce texte est public : ne rien y mettre de confidentiel.
export const connaissances = {
  Profil: `
Souleymane BA est développeur full stack et IA, basé à Dakar, au Sénégal.
Il est curieux, polyvalent et persévérant, et parle français et wolof.
Il est disponible pour de nouvelles missions.
Qualités : apprend vite, analyse et résout les problèmes, travaille en autonomie, prend des initiatives, rigoureux, créatif, collabore bien en équipe.
Adaptation : il s'adapte facilement aux nouvelles technologies comme aux nouveaux lieux et aux nouvelles équipes. Passé d'un bac littéraire au développement, il travaille aujourd'hui avec Vue.js, React, React Native, Django et FastAPI.`,

  Parcours: `
2023 : baccalauréat, série L2.
Depuis 2024 : licence en développement web et mobile à l'Université Cheikh Hamidou Kane, en cours.
2025 à 2026 : CPS développement web, mobile et IA chez Simplon Sénégal, promotion 9.
2025 à 2026 : fondateur et développeur full stack de Mimosy.
2025 à 2026 : CPS IBM en intelligence artificielle sur Coursera, terminé. La licence est sa seule formation en cours.`,

  Compétences: `
Front-end : React, Vue.js 3, JavaScript (ES6+), Tailwind CSS.
Mobile : React Native.
Back-end : Python, Django, Django REST Framework, FastAPI, Django Channels, WebSocket, Celery.
Données : PostgreSQL, MySQL, Supabase, Neon, Redis.
IA : OpenRouter, Hugging Face, Google AI Studio, Ollama ; agents et solutions qui traitent texte, voix et image.
Outils et services : Figma, Git, GitHub, Docker, Docker Compose, Postman, PayDunya, Brevo.
Méthode : il analyse le besoin, maquette, prototype, développe, puis livre de bout en bout.
Il donne de l'importance à l'architecture, pour que le code reste facile à maintenir et à faire évoluer, et à l'expérience utilisateur : il met l'utilisateur au cœur des solutions.`,

  Projets: `
Mimosy : plateforme qui relie particuliers et prestataires de services au Sénégal. Souleymane en est le fondateur et développeur. Interface Vue.js 3 et Tailwind CSS, API Django REST Framework, PostgreSQL, Docker, authentification JWT, messagerie en temps réel, paiement et trois agents IA. Site : https://mimosy-plateforme-front.vercel.app/
Les agents IA de Mimosy :
- Aby accompagne le prestataire pour compléter son profil professionnel, avec des questions courtes.
- Fassa fait passer au prestataire un entretien vocal de cinq minutes maximum, puis rédige un rapport. C'est un administrateur humain qui prend la décision.
- Mimo aide le client à décrire son besoin par texte, voix ou photo, puis propose jusqu'à trois prestataires réels de la plateforme.
Ces agents utilisent Gemini. Ils parlent français, le wolof est en phase expérimentale. Si l'IA est en panne, des règles automatiques prennent le relais.
Intérêt : le prestataire est guidé même s'il n'est pas à l'aise avec l'écrit, et l'équipe vérifie les profils plus vite.
Clinique Physio Mont-Royal : réservation en ligne et portail patient pour une clinique de physiothérapie fictive de Montréal ; toutes les données sont fictives. Un serveur FastAPI et une base PostgreSQL avec pgvector alimentent le site React, l'application mobile React Native (Expo) et l'application de bureau .NET. Le site est en ligne ; les applications mobile et de bureau sont en cours de développement.
Fonctions du site : réservation d'une plage, dépôt par Stripe en mode test, espace patient, notes cliniques chiffrées du thérapeute, administration.
L'assistant de la clinique répond aux questions pratiques à partir d'une base de connaissances. Il ne pose pas de diagnostic et renvoie vers le 911 en cas d'urgence. Site : https://clinique-physio-tawny.vercel.app/
AgriMétéo : carte interactive du Sénégal. On choisit une région pour voir la météo, un score de risque agricole sur 100 et son évolution sur les prochains jours. Vue, Chart.js, OpenWeatherMap. Site : https://agrimeteo.netlify.app/
Sunu-Idée : boîte à idées anonyme où chaque membre d'une promotion propose une idée sans donner son nom, avec recherche et catégories. JavaScript, Tailwind CSS, Supabase. Site : https://sunu-idee-rouge.vercel.app/
Suivi Idée : projet académique Simplon, gestion d'idées avec classification par IA (OpenRouter).`,

  Contact: `
E-mail : basouleymane2180@gmail.com
LinkedIn : https://www.linkedin.com/in/souleymane-ba-622716429/
GitHub : https://github.com/SouleymaneBa88
Le CV se télécharge depuis la section À propos du site.`,
}

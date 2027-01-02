# Portfolio de Souleymane BA

Mon portfolio de développeur full stack et IA : parcours, compétences, projets et le Griot, un assistant qui répond aux questions sur mon travail.

Site : https://souleymaneba-kora.vercel.app

## Technologies

- React 19, React Router et Vite
- CSS sans framework, thèmes clair et sombre
- Fonction serveur Vercel et API Gemini pour le Griot

## Lancer le projet

```bash
npm install
cp .env.example .env.local   # puis y mettre une clé Gemini
npm run dev
```

Sans clé, le site fonctionne et le Griot donne des réponses écrites d'avance aux questions proposées.

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Version de production |
| `npm test` | Tests du Griot et du tissage |
| `npm run lint` | Vérification du code |

## Organisation

- `src/data` : textes, parcours, compétences et projets
- `src/pages` : accueil, détail d'un projet et page introuvable
- `src/components` : sections et éléments partagés
- `src/lib/weave.js` : dessine les bandes tissées, un motif par lettre
- `server/connaissances.js` : tout ce que le Griot sait
- `server/griot.js` : consignes, filtre des questions hors sujet et appel à Gemini
- `api/griot.js` : point d'entrée de l'API

## Mise en ligne

Chaque envoi sur `main` met le site à jour sur Vercel. La variable d'environnement `GEMINI_API_KEY` est nécessaire pour activer le Griot.

## Contact

[LinkedIn](https://www.linkedin.com/in/souleymane-ba-622716429/) · [GitHub](https://github.com/SouleymaneBa88)

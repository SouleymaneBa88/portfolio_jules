import { demanderAuGriot, lireMessages } from '../server/griot.js'

// Limite simple par visiteur, pour protéger le quota de la clé.
const LIMITE = 10
const FENETRE = 60_000
const visites = new Map()

function tropDeQuestions(ip) {
  const maintenant = Date.now()
  if (visites.size > 1000) visites.clear()
  const recentes = (visites.get(ip) ?? []).filter((date) => maintenant - date < FENETRE)
  visites.set(ip, [...recentes, maintenant])
  return recentes.length >= LIMITE
}

const erreur = (status, message) => Response.json({ error: message }, { status })

export async function POST(request) {
  const cle = process.env.GEMINI_API_KEY
  if (!cle) return erreur(503, 'Clé GEMINI_API_KEY absente')

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local'
  if (tropDeQuestions(ip)) return erreur(429, 'Trop de questions')

  const messages = lireMessages(await request.json().catch(() => null))
  if (!messages) return erreur(400, 'Question invalide')

  try {
    return Response.json(await demanderAuGriot(messages, cle))
  } catch (e) {
    console.error('Griot :', e.message)
    return erreur(502, 'Le Griot est indisponible')
  }
}

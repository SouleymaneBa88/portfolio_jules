import { useEffect, useRef, useState } from 'react'
import KoraIcon from './KoraIcon'
import { fallback, greeting, questions } from '../data/griot'
import './Griot.css'

const stringHeights = [60, 90, 120, 150, 175, 200]

function Kora3D({ fast }) {
  return (
    <div className="kora" aria-hidden="true">
      <div className={fast ? 'kora-spin kora-fast' : 'kora-spin'}>
        {stringHeights.map((height, i) => (
          <span
            key={height}
            className="kora-string"
            style={{ height, transform: `rotateY(${i * 60}deg) translateZ(70px)` }}
          />
        ))}
        <span className="kora-base" />
      </div>
    </div>
  )
}

function Message({ message }) {
  if (message.from === 'user') return <div className="message-user">{message.text}</div>

  return (
    <div className="message-bot">
      <p>{message.text}</p>
      <div className="message-sources">
        {message.sources.map((source) => (
          <span key={source}>↳ {source}</span>
        ))}
      </div>
    </div>
  )
}

async function askGriot(messages, signal) {
  const response = await fetch('/api/griot', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-6) }),
    signal,
  })
  if (!response.ok) throw new Error(`Erreur ${response.status}`)
  return response.json()
}

function Griot() {
  const [messages, setMessages] = useState([greeting])
  const [asked, setAsked] = useState([])
  const [draft, setDraft] = useState('')
  const [thinking, setThinking] = useState(false)
  const request = useRef(null)
  const messagesBox = useRef(null)

  useEffect(() => () => request.current?.abort(), [])

  // Garde le dernier message visible.
  useEffect(() => {
    messagesBox.current.scrollTop = messagesBox.current.scrollHeight
  }, [messages, thinking])

  async function send(question, backup) {
    if (thinking) return
    const history = [...messages, { from: 'user', text: question }]
    const controller = new AbortController()
    request.current = controller
    setMessages(history)
    setDraft('')
    setThinking(true)

    let answer
    try {
      answer = await askGriot(history, controller.signal)
    } catch {
      answer = backup
    }
    if (controller.signal.aborted) return
    setThinking(false)
    setMessages([...history, { from: 'bot', text: answer.text, sources: answer.sources }])
  }

  function askSuggestion(question) {
    setAsked([...asked, question.label])
    send(question.label, question)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const question = draft.trim()
    if (question) send(question, fallback)
  }

  function reset() {
    request.current?.abort()
    setMessages([greeting])
    setAsked([])
    setDraft('')
    setThinking(false)
  }

  const suggestions = thinking ? [] : questions.filter((q) => !asked.includes(q.label))

  return (
    <section id="griot" className="griot">
      <div className="griot-inner">
        <div className="griot-panel surface">
          <div className="griot-intro">
            <Kora3D fast={thinking} />
            <p className="section-label griot-label">Mon assistant</p>
            <h2 className="griot-title">Posez-lui vos questions.</h2>
            <p className="griot-text">
              Le griot joue de la kora et raconte l’histoire. Celui-ci connaît mes projets, ma stack
              et ma méthode, et vous passe la main dès qu’il faut un humain.
            </p>
            <p className="griot-note">
              Réponses générées par IA à partir de mon CV, avec de possibles erreurs. Vos questions
              passent par un service externe : n’y mettez rien de personnel.
            </p>
          </div>

          <div className="chat">
            <div className="chat-head">
              <span className="chat-name">
                <span className="dot" />
                Le Griot
              </span>
              <button type="button" className="chip" onClick={reset}>
                Recommencer
              </button>
            </div>

            <div className="chat-messages" ref={messagesBox} aria-live="polite">
              {messages.map((message, i) => (
                <Message key={i} message={message} />
              ))}
              {thinking && (
                <div className="chat-thinking">
                  <KoraIcon width={26} height={22} strokeWidth={6} animated />
                  <span>Le Griot accorde sa réponse…</span>
                </div>
              )}
            </div>

            <div className="chat-suggestions">
              {suggestions.map((question) => (
                <button
                  key={question.label}
                  type="button"
                  className="chip"
                  onClick={() => askSuggestion(question)}
                >
                  {question.label}
                </button>
              ))}
            </div>

            <form className="chat-form" onSubmit={handleSubmit}>
              <label htmlFor="question" className="visually-hidden">
                Votre question au Griot
              </label>
              <div className="chat-field surface">
                <input
                  id="question"
                  value={draft}
                  maxLength={500}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Parcours, stack, projets, méthode…"
                  autoComplete="off"
                />
                <button type="submit" className="chat-send btn" aria-label="Envoyer">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Griot

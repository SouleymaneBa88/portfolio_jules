import KoraIcon from './KoraIcon'
import './GriotButton.css'

// Bouton flottant sur ordinateur, barre en bas de l'écran sur mobile.
function GriotButton() {
  return (
    <div className="griot-button-wrap">
      <a href="#griot" className="griot-button surface" aria-label="Ouvrir le Griot, assistant IA">
        <span className="griot-button-icon">
          <KoraIcon width={18} height={16} accent="currentColor" animated />
        </span>
        <span className="griot-button-label">
          Demander au Griot<span className="mobile-only">…</span>
        </span>
        <span className="griot-button-arrow" aria-hidden="true">
          ↑
        </span>
      </a>
    </div>
  )
}

export default GriotButton

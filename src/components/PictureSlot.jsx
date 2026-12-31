// Affiche l'image si elle existe, sinon un cadre avec un texte d'attente.
function PictureSlot({ src, label, className = '' }) {
  if (src) return <img className={`picture-slot ${className}`} src={src} alt={label} />
  return <div className={`picture-slot ${className}`}>{label}</div>
}

export default PictureSlot

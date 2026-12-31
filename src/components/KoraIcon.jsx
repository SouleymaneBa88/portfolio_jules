// Les trois cordes du Griot. `animated` les fait vibrer,
// `accent` est la couleur de la dernière corde.
function KoraIcon({ width, height, strokeWidth = 7, animated = false, accent = 'var(--acc)' }) {
  const className = animated ? 'string' : undefined
  return (
    <svg width={width} height={height} viewBox="0 0 70 60" aria-hidden="true">
      <g strokeWidth={strokeWidth} strokeLinecap="round" stroke="currentColor">
        <line className={className} x1="20" y1="56" x2="20" y2="36" />
        <line className={className} x1="35" y1="56" x2="35" y2="22" />
        <line className={className} x1="50" y1="56" x2="50" y2="4" stroke={accent} />
      </g>
    </svg>
  )
}

export default KoraIcon

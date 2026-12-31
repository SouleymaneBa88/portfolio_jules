import logoClair from '../assets/souleymane-ba-logo-clair.svg?raw'
import logoSombre from '../assets/souleymane-ba-logo-sombre.svg?raw'

const logos = { clair: logoClair, sombre: logoSombre }

// Le SVG est inséré dans la page (et non en <img>) pour que son texte
// utilise la police Jost. Clair : pour fond clair. Sombre : pour fond sombre.
function BrandLogo({ variant }) {
  return <div dangerouslySetInnerHTML={{ __html: logos[variant] }} />
}

export default BrandLogo

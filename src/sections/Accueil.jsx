import { FolderOpen, Mail } from 'lucide-react'
import CvLink from '../components/CvLink.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { PROFILE } from '../data/profile.js'
import './Accueil.css'

// Accueil traité comme le cartouche d'un plan d'architecte :
// identité, présentation, puis les informations clés rangées dans une grille.
function Accueil() {
  return (
    <section id="accueil" className="hero" aria-labelledby="accueil-title">
      <div className="container">
        <div className="hero__sheet">
          <div className="hero__main">
            <p className="hero__availability">
              <span className="hero__status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </p>
            <h1 id="accueil-title" className="hero__name">
              {PROFILE.fullName}
            </h1>
            <p className="hero__role">{PROFILE.role}</p>
            <p className="hero__pitch">{PROFILE.pitch}</p>

            <div className="hero__actions">
              <a href="#projets" className="button">
                <FolderOpen aria-hidden="true" />
                Voir mes projets
              </a>
              <CvLink className="button button--outline">Voir mon CV</CvLink>
              <a href="#contact" className="button button--outline">
                <Mail aria-hidden="true" />
                Me contacter
              </a>
            </div>

            <SocialLinks />
          </div>

          <div className="hero__photo">
            <img src={PROFILE.heroPhoto.url} alt={PROFILE.heroPhoto.alt} width="506" height="506" />
          </div>

          <dl className="hero__facts">
            {PROFILE.keyFacts.map(({ label, value }) => (
              <div key={label} className="hero__fact">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Accueil

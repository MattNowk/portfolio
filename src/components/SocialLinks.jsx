import { FaGithub, FaGitlab, FaLinkedin } from 'react-icons/fa6'
import { PROFILE } from '../data/profile.js'
import './SocialLinks.css'

const SOCIAL_LINKS = [
  { label: 'LinkedIn', url: PROFILE.links.linkedin, Icon: FaLinkedin },
  { label: 'GitHub', url: PROFILE.links.github, Icon: FaGithub },
  { label: 'GitLab', url: PROFILE.links.gitlab, Icon: FaGitlab },
]

// Liens vers les profils externes. `variant="compact"` : version texte pour le pied de page.
function SocialLinks({ variant = 'default' }) {
  return (
    <ul className={`social-links social-links--${variant}`} aria-label="Mes profils en ligne">
      {SOCIAL_LINKS.map(({ label, url, Icon }) => (
        <li key={label}>
          <a className="social-links__link" href={url} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" />
            {label}
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks

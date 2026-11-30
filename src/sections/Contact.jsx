import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import Section from '../components/Section.jsx'
import { PROFILE } from '../data/profile.js'
import './Contact.css'

// Le site est statique (GitHub Pages) : pas de formulaire, mais un lien mailto:
// qui ouvre la messagerie du visiteur avec l'adresse et l'objet préremplis.
const MAIL_SUBJECT = 'Prise de contact depuis votre portfolio'
const MAILTO_URL = `mailto:${PROFILE.email}?subject=${encodeURIComponent(MAIL_SUBJECT)}`
const COPIED_DURATION_MS = 2500

function Contact() {
  const [isCopied, setIsCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), COPIED_DURATION_MS)
    } catch {
      // Presse-papiers indisponible : l'adresse reste visible et sélectionnable.
    }
  }

  return (
    <Section
      id="contact"
      title="Contact"
      intro="Un poste, une mission ou une question sur un projet ? Écrivez-moi, je réponds rapidement."
    >
      <div className="contact">
        <p className="contact__availability">
          <span className="contact__dot" aria-hidden="true" />
          {PROFILE.availability}
        </p>

        <p className="contact__email-line">
          <a className="contact__email" href={MAILTO_URL}>
            {PROFILE.email}
          </a>
        </p>

        <div className="contact__actions">
          <a className="button" href={MAILTO_URL}>
            <Mail aria-hidden="true" />
            M’écrire un e-mail
          </a>
          <button type="button" className="button button--outline" onClick={copyEmail}>
            {isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {isCopied ? 'Adresse copiée' : 'Copier l’adresse'}
          </button>
          <a
            className="button button--outline"
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin aria-hidden="true" />
            Me suivre sur LinkedIn
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>

        {/* Annonce la copie aux lecteurs d'écran */}
        <p className="sr-only" role="status">
          {isCopied ? 'Adresse e-mail copiée dans le presse-papiers.' : ''}
        </p>
      </div>
    </Section>
  )
}

export default Contact

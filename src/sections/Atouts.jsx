import { ArrowDown } from 'lucide-react'
import Section from '../components/Section.jsx'
import { STRENGTHS } from '../data/strengths.js'
import './Atouts.css'

// Ce qui me distingue : quatre atouts, chacun relié à une preuve concrète plus bas.
function Atouts() {
  return (
    <Section
      id="atouts"
      title="Ce qui me distingue"
      intro="Beaucoup de développeurs savent coder. Voici ce que j’apporte en plus, avec à chaque fois de quoi le vérifier."
    >
      <ul className="strengths">
        {STRENGTHS.map(({ title, text, Icon, proofs }) => (
          <li key={title} className="strength" data-reveal>
            <span className="strength__icon">
              <Icon aria-hidden="true" />
            </span>
            <h3 className="strength__title">{title}</h3>
            <p className="strength__text">{text}</p>
            <ul className="strength__proofs" aria-label="Preuves">
              {proofs.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>
                    {label}
                    <ArrowDown aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Atouts

import Section from '../components/Section.jsx'
import { APPROACH } from '../data/approach.js'
import './Approche.css'

// Ma façon de travailler : quelques principes, chacun relié à un exemple concret plus bas.
function Approche() {
  return (
    <Section
      id="approche"
      title="Ma façon de travailler"
      intro="Quelques principes que j’applique sur mes projets, avec un exemple à chaque fois."
    >
      <ul className="approach">
        {APPROACH.map(({ title, text, Icon, examples }) => (
          <li key={title} className="approach__item" data-reveal>
            <h3 className="approach__title">
              <Icon aria-hidden="true" />
              {title}
            </h3>
            <p className="approach__text">{text}</p>
            <p className="approach__examples">
              {examples.length > 1 ? 'Exemples' : 'Exemple'} :{' '}
              {examples.map(({ label, href }, index) => (
                <span key={href + label}>
                  {index > 0 && ', '}
                  <a href={href}>{label}</a>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Approche

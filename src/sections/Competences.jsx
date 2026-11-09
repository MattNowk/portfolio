import Section from '../components/Section.jsx'
import { HARD_SKILLS, LANGUAGES, SOFT_SKILLS } from '../data/about.js'
import './Competences.css'

function TagList({ items, label }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Competences() {
  return (
    <Section
      id="competences"
      title="Compétences"
      intro="Une base full stack solide, du maquettage au déploiement, et un goût pour la conception d’architectures propres."
    >
      <div className="skills">
        <div className="skills__technical">
          <h3 className="skills__title">Compétences techniques</h3>
          <dl className="skills__table">
            {HARD_SKILLS.map(({ category, items }) => (
              <div key={category} className="skills__row">
                <dt>{category}</dt>
                <dd>
                  <TagList items={items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="skills__side">
          <div>
            <h3 className="skills__title">Savoir-être</h3>
            <TagList items={SOFT_SKILLS} />
          </div>

          <div>
            <h3 className="skills__title">Langues</h3>
            <dl className="skills__languages">
              {LANGUAGES.map(({ name, level }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Competences

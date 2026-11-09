import { ChevronDown } from 'lucide-react'
import Section from '../components/Section.jsx'
import FavoriteGames from '../components/FavoriteGames.jsx'
import FavoriteCulture from '../components/FavoriteCulture.jsx'
import FoodStory from '../components/FoodStory.jsx'
import { BIO, INTERESTS } from '../data/about.js'
import './APropos.css'

// Le côté humain : présentation courte, centres d'intérêt,
// et mes classements (jeux, films, séries) repliés pour garder la page concise.
function APropos() {
  return (
    <Section id="a-propos" title="En dehors du code">
      <div className="about">
        <div className="about__text">
          {BIO.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="about__interests" aria-label="Centres d’intérêt">
            {INTERESTS.map(({ label, Icon }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <FoodStory />
      </div>

      <details className="about__favorites">
        <summary className="about__favorites-toggle">
          <ChevronDown aria-hidden="true" />
          Voir mes jeux, films, séries et artistes préférés
        </summary>
        <div className="about__favorites-content">
          <FavoriteGames />
          <FavoriteCulture />
        </div>
      </details>
    </Section>
  )
}

export default APropos

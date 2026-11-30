import { ChevronDown } from 'lucide-react'
import Section from '../components/Section.jsx'
import FavoriteGames from '../components/FavoriteGames.jsx'
import FavoriteCulture from '../components/FavoriteCulture.jsx'
import FoodStory from '../components/FoodStory.jsx'
import { BIO, INTERESTS } from '../data/about.js'
import './APropos.css'

// Le côté humain : la photo (qui lance la vidéo) à gauche, la présentation rangée en lignes à droite,
// puis mes classements (jeux, films, séries) repliés pour garder la page concise.
function APropos() {
  return (
    <Section id="a-propos" title="En dehors du code">
      <div className="about" data-reveal>
        <FoodStory />

        <div className="about__text">
          {BIO.map((paragraph) => (
            <p key={paragraph} className="about__bio">
              {paragraph}
            </p>
          ))}

          <dl className="about__rows">
            <div className="about__row">
              <dt>Centres d’intérêt</dt>
              <dd>
                <ul className="about__interests">
                  {INTERESTS.map(({ label, Icon }) => (
                    <li key={label}>
                      <Icon aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="about__row">
              <dt>L’histoire de la photo</dt>
              <dd>
                Elle vient de mon enthousiasme, à Londres, devant un fish and chips qui venait
                d’arriver sur la table. Je crois qu’elle me résume assez bien.
              </dd>
            </div>
          </dl>
        </div>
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

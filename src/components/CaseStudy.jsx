import { ChevronDown, FileText } from 'lucide-react'
import ImageGallery from './ImageGallery.jsx'
import './CaseStudy.css'

// Étude de cas : l'essentiel est visible tout de suite (résumé, technologies, documents),
// le détail (enjeux, réalisations, captures, bilan) se déplie à la demande.
function CaseStudy({ project }) {
  const {
    id,
    name,
    tagline,
    status,
    badges,
    summary,
    stakes,
    featuresTitle = 'Ce que j’ai réalisé',
    features,
    deliverables,
    stack,
    screenshots = [],
    takeaways,
    documents = [],
  } = project
  const headingId = `${id}-title`

  return (
    <article id={id} className="case-study" aria-labelledby={headingId} data-reveal>
      <header className="case-study__header">
        <div className="case-study__title-row">
          <h4 id={headingId} className="case-study__name">
            {name}
          </h4>
          {status && <span className="case-study__status">{status}</span>}
        </div>
        <p className="case-study__tagline">{tagline}</p>
        <ul className="case-study__badges" aria-label="Contexte du projet">
          {badges.map((badge) => (
            <li key={badge}>{badge}</li>
          ))}
        </ul>
      </header>

      <div className="case-study__overview">
        <p className="case-study__summary">{summary}</p>
        <div className="case-study__aside">
          <ul className="tag-list" aria-label={`Technologies et outils du projet ${name}`}>
            {stack.map((tool) => (
              <li key={tool} className="tag">
                {tool}
              </li>
            ))}
          </ul>
          {documents.length > 0 && (
          <div className="case-study__documents">
            {documents.map(({ label, detail, url }) => (
              <a key={label} className="case-study__document" href={url} target="_blank" rel="noopener noreferrer">
                <FileText aria-hidden="true" />
                <span>
                  {label}
                  <span className="case-study__document-detail">{detail}</span>
                </span>
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            ))}
          </div>
          )}
        </div>
      </div>

      <details className="case-study__details">
        <summary className="case-study__toggle">
          <ChevronDown aria-hidden="true" />
          <span>
            Lire l’étude de cas complète<span className="sr-only"> : {name}</span>
          </span>
        </summary>

        <div className="case-study__more">
          <div className="case-study__block">
            <h5 className="case-study__subtitle">
              Les enjeux
            </h5>
            <ul className="case-study__stakes">
              {stakes.map(({ title, text }) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="case-study__block">
            <h5 className="case-study__subtitle">
              {featuresTitle}
            </h5>
            <dl className="case-study__features">
              {features.map(({ title, text }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>

          {deliverables && (
            <div className="case-study__block">
              <h5 className="case-study__subtitle">Livrables</h5>
              <ul className="tag-list">
                {deliverables.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {screenshots.length > 0 && (
            <div className="case-study__block">
              <h5 className="case-study__subtitle">En images</h5>
              <ImageGallery images={screenshots} />
            </div>
          )}

          <div className="case-study__block">
            <h5 className="case-study__subtitle">
              Ce que j’en retiens
            </h5>
            <p className="case-study__takeaways">{takeaways}</p>
          </div>
        </div>
      </details>
    </article>
  )
}

export default CaseStudy

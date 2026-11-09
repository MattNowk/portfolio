import { ArrowDown, ExternalLink, MapPin } from 'lucide-react'
import './Timeline.css'

// Lien vers un projet : ancre interne (#…) vers son étude de cas, ou site externe.
function ProjectName({ name, url }) {
  if (!url) return <strong>{name}</strong>

  if (url.startsWith('#')) {
    return (
      <a href={url} className="timeline__project-link">
        {name}
        <ArrowDown aria-hidden="true" />
        <span className="sr-only"> (étude de cas plus bas sur la page)</span>
      </a>
    )
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="timeline__project-link">
      {name}
      <ExternalLink aria-hidden="true" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}

function TimelineProjects({ label, items }) {
  return (
    <p className="timeline__projects">
      <span className="timeline__projects-label">{label} :</span>{' '}
      {items.map(({ name, url, description }, index) => (
        <span key={name}>
          {index > 0 && ', '}
          <ProjectName name={name} url={url} />
          {description && ` (${description})`}
        </span>
      ))}
    </p>
  )
}

function TimelineItem({ title, organization, location, period, details, projects, link }) {
  return (
    <li className="timeline__item" data-reveal>
      <p className="timeline__period">{period}</p>
      <div className="timeline__body">
        <h3 className="timeline__title">{title}</h3>
        <p className="timeline__place">
          <strong>{organization}</strong>
          <span className="timeline__location">
            <MapPin aria-hidden="true" />
            {location}
          </span>
        </p>
        {details && (
          <ul className="timeline__details">
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
        {projects && <TimelineProjects {...projects} />}
        {link && (
          <p className="timeline__projects">
            <a href={link.href} className="timeline__project-link">
              {link.label}
              <ArrowDown aria-hidden="true" />
            </a>
          </p>
        )}
      </div>
    </li>
  )
}

// Frise chronologique, de la plus récente à la plus ancienne.
function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <TimelineItem key={`${item.title}-${item.period}`} {...item} />
      ))}
    </ol>
  )
}

export default Timeline

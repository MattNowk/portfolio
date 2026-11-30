import './Card.css'

// Carte à bordure fine avec un titre.
function Card({ title, headingLevel = 3, className = '', children }) {
  const Heading = `h${headingLevel}`

  return (
    <article className={`card ${className}`}>
      <Heading className="card__title">{title}</Heading>
      {children}
    </article>
  )
}

export default Card

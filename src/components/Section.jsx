import './Section.css'

// Conteneur commun aux sections du one page : titre (h2) et introduction facultative.
function Section({ id, title, intro, className = '', children }) {
  const headingId = `${id}-title`

  return (
    <section id={id} className={`section ${className}`} aria-labelledby={headingId}>
      <div className="container">
        <header className="section__header" data-reveal>
          <h2 id={headingId} className="section__title">
            {title}
          </h2>
          {intro && <p className="section__intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export default Section

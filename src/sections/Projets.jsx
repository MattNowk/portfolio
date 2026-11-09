import { CalendarDays, ExternalLink, User, Users } from 'lucide-react'
import CaseStudy from '../components/CaseStudy.jsx'
import Section from '../components/Section.jsx'
import { CRAZY, FURIOUS_DUCKS, GAMELAB, GAMETEST } from '../data/caseStudies.js'
import { EXPERIMENTS, PROJECTS } from '../data/projects.js'
import './Projets.css'

// Ordre des études de cas : du plus récent (projet d'examen en cours) au plus ancien.
const CASE_STUDIES = [FURIOUS_DUCKS, GAMELAB, CRAZY, GAMETEST]

function ProjectRow({ id, name, period, type, Icon, workMode, description, tags, link }) {
  const WorkModeIcon = workMode === 'En équipe' ? Users : User

  return (
    <li id={id} className="project" data-reveal>
      <div className="project__heading">
        <span className="project__icon">
          <Icon aria-hidden="true" />
        </span>
        <div>
          <h4 className="project__name">{name}</h4>
          <p className="project__type">{type}</p>
        </div>
      </div>

      <div className="project__content">
        <p>{description}</p>
        <ul className="tag-list" aria-label={`Technologies et méthodes du projet ${name}`}>
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        {link && (
          <a className="project__link" href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
            <ExternalLink aria-hidden="true" />
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        )}
      </div>

      <ul className="project__meta" aria-label="Contexte">
        {period && (
          <li>
            <CalendarDays aria-hidden="true" />
            {period}
          </li>
        )}
        <li>
          <WorkModeIcon aria-hidden="true" />
          {workMode}
        </li>
      </ul>
    </li>
  )
}

function Projets() {
  return (
    <Section
      id="projets"
      title="Projets"
      intro="Des projets livrés en entreprise, des expérimentations autour de l’IA et du DevOps, puis quatre études de cas détaillées."
    >
      <h3 className="subsection-title">En entreprise</h3>
      <ul className="projects">
        {PROJECTS.map((project) => (
          <ProjectRow key={`${project.name}-${project.period}`} {...project} />
        ))}
      </ul>

      <h3 className="subsection-title projets__group-title">Expérimentations</h3>
      <ul className="projects">
        {EXPERIMENTS.map((project) => (
          <ProjectRow key={project.id} {...project} />
        ))}
      </ul>

      <h3 className="subsection-title projets__group-title">Études de cas</h3>
      <div className="projets__cases">
        {CASE_STUDIES.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}

export default Projets

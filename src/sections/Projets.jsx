import { CalendarDays, User, Users } from 'lucide-react'
import CaseStudy from '../components/CaseStudy.jsx'
import Section from '../components/Section.jsx'
import { CRAZY, GAMELAB, GAMETEST } from '../data/caseStudies.js'
import { PROJECTS } from '../data/projects.js'
import './Projets.css'

// Ordre des études de cas : du projet le plus complet au plus ancien.
const CASE_STUDIES = [GAMELAB, CRAZY, GAMETEST]

function ProjectRow({ name, period, type, Icon, workMode, description, tags }) {
  const WorkModeIcon = workMode === 'En équipe' ? Users : User

  return (
    <li className="project">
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
      </div>

      <ul className="project__meta" aria-label="Contexte">
        <li>
          <CalendarDays aria-hidden="true" />
          {period}
        </li>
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
      intro="Des projets livrés en entreprise, puis trois études de cas détaillées, de la conception à la mise en production."
    >
      <h3 className="subsection-title">En entreprise</h3>
      <ul className="projects">
        {PROJECTS.map((project) => (
          <ProjectRow key={`${project.name}-${project.period}`} {...project} />
        ))}
      </ul>

      <h3 className="subsection-title projets__case-title">Études de cas</h3>
      <div className="projets__cases">
        {CASE_STUDIES.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}

export default Projets

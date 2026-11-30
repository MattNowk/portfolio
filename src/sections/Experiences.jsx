import Section from '../components/Section.jsx'
import Timeline from '../components/Timeline.jsx'
import { EXPERIENCES } from '../data/parcours.js'

function Experiences() {
  return (
    <Section
      id="experiences"
      title="Expériences professionnelles"
      intro="Trois ans en entreprise : applications métier, sites e-commerce et institutionnels, développement mobile."
    >
      <Timeline items={EXPERIENCES} />
    </Section>
  )
}

export default Experiences

import Section from '../components/Section.jsx'
import Timeline from '../components/Timeline.jsx'
import { FORMATIONS } from '../data/parcours.js'

function Formations() {
  return (
    <Section
      id="formations"
      title="Formations"
      intro="Du titre de développeur web (Bac +2) au Mastère Architecte Web (Bac +5)."
    >
      <Timeline items={FORMATIONS} />
    </Section>
  )
}

export default Formations

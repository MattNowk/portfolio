import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SectionTopButton from './components/SectionTopButton.jsx'
import Accueil from './sections/Accueil.jsx'
import Approche from './sections/Approche.jsx'
import Competences from './sections/Competences.jsx'
import Experiences from './sections/Experiences.jsx'
import Projets from './sections/Projets.jsx'
import Formations from './sections/Formations.jsx'
import APropos from './sections/APropos.jsx'
import Contact from './sections/Contact.jsx'
import { SECTIONS, SECTION_IDS } from './data/sections.js'
import { useScrollSpy } from './hooks/useScrollSpy.js'
import { useReveal } from './hooks/useReveal.js'

function App() {
  const { activeIndex, isDeepInSection } = useScrollSpy(SECTION_IDS)
  const activeSection = SECTIONS[activeIndex]
  useReveal()

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header activeId={activeSection.id} />
      <main id="contenu" tabIndex={-1}>
        <Accueil />
        <Approche />
        <Competences />
        <Experiences />
        <Projets />
        <Formations />
        <APropos />
        <Contact />
      </main>
      <Footer />
      <SectionTopButton section={activeSection} isVisible={isDeepInSection && activeIndex > 0} />
    </>
  )
}

export default App

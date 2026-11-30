import { Accessibility, Bot, DraftingCompass, Workflow } from 'lucide-react'

// Section « Ma façon de travailler » : des principes appliqués, chacun illustré par un exemple sur la page.
export const APPROACH = [
  {
    title: 'Penser jusqu’à la mise en ligne',
    text: 'J’aime que le code arrive en production de façon fiable : conteneurs Docker, intégration continue, environnement de préproduction.',
    Icon: Workflow,
    examples: [
      { label: 'le workflow Docker et Jenkins du Mastère', href: '#furious-ducks' },
      { label: 'ce portfolio, vérifié avant chaque mise en ligne', href: '#ce-portfolio' },
    ],
  },
  {
    title: 'Rendre les sites accessibles',
    text: 'Navigation au clavier, contrastes, lecteurs d’écran : je m’appuie sur le RGAA et les WCAG, qui concernent de plus en plus d’entreprises depuis l’entrée en application de l’European Accessibility Act en juin 2025.',
    Icon: Accessibility,
    examples: [{ label: 'l’audit automatique de ce site', href: '#ce-portfolio' }],
  },
  {
    title: 'Utiliser l’IA avec méthode',
    text: 'J’utilise des outils d’IA générative au quotidien pour gagner du temps, de façon responsable : je ne leur transmets ni données sensibles ni l’intégralité du code d’un projet, et je relis et teste tout ce qu’ils produisent.',
    Icon: Bot,
    examples: [{ label: 'un chatbot réalisé en projet d’entraînement', href: '#chatbot-ia' }],
  },
  {
    title: 'Concevoir avant de développer',
    text: 'Cahier des charges, modélisation UML et MCD, maquettes : je prends le temps de poser l’architecture avant d’écrire le code.',
    Icon: DraftingCompass,
    examples: [{ label: 'GameLab, une API, une application web et une application mobile', href: '#gamelab' }],
  },
]

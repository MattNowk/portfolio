import { Accessibility, Bot, DraftingCompass, Workflow } from 'lucide-react'

// Section « Ce qui me distingue » : chaque atout renvoie vers une preuve sur la page.
export const STRENGTHS = [
  {
    title: 'Je pense jusqu’à la mise en production',
    text: 'Conteneurs Docker, pipelines CI/CD, environnements de préproduction : je ne m’arrête pas au code, je construis le chemin qui l’amène en production, de façon fiable et répétable.',
    Icon: Workflow,
    proofs: [
      { label: 'Workflow Docker et Jenkins (Mastère)', href: '#furious-ducks' },
      { label: 'Ce portfolio, testé et déployé automatiquement', href: '#ce-portfolio' },
    ],
  },
  {
    title: 'Des sites utilisables par tous',
    text: 'Navigation au clavier, contrastes, lecteurs d’écran : j’applique le RGAA et les WCAG dès la conception. Un vrai besoin depuis l’entrée en application de l’European Accessibility Act en juin 2025.',
    Icon: Accessibility,
    proofs: [{ label: 'Audit d’accessibilité à chaque mise en ligne', href: '#ce-portfolio' }],
  },
  {
    title: 'L’IA, utile et maîtrisée',
    text: 'J’ai conçu un chatbot qui fait tourner un modèle de langage en local : les données ne quittent pas la machine, un enjeu de confidentialité et de RGPD pour les entreprises. J’utilise aussi l’IA générative au quotidien, en gardant la relecture et les tests de mon côté.',
    Icon: Bot,
    proofs: [{ label: 'Chatbot IA local', href: '#chatbot-ia' }],
  },
  {
    title: 'Une vision d’architecte',
    text: 'Cahier des charges, modélisation UML et MCD, choix d’architecture argumentés, estimation des coûts : je conçois avant de développer, et je sais expliquer mes choix.',
    Icon: DraftingCompass,
    proofs: [{ label: 'GameLab : API, web et mobile', href: '#gamelab' }],
  },
]

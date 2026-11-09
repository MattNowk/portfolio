import { Bot, Building2, GraduationCap, ShoppingCart, Ticket, Workflow } from 'lucide-react'

// Projets professionnels affichés dans la section « Mes projets ».

export const PROJECTS = [
  {
    name: 'Almadia Pro',
    period: '2023 – 2025',
    type: 'Site B2B pour les professionnels de santé (pharmaciens)',
    Icon: ShoppingCart,
    workMode: 'Autonomie complète',
    description:
      'Site réalisé de A à Z : maquettage, rédaction du cahier des charges, développement, puis mise en production sécurisée avec un environnement de préproduction.',
    tags: ['Symfony', 'JavaScript', 'CSS', 'Maquettage', 'Cahier des charges', 'Préproduction'],
  },
  {
    name: 'Almadia',
    period: '2025',
    type: 'Site institutionnel',
    Icon: Building2,
    workMode: 'Autonomie complète',
    description:
      'Site institutionnel de l’entreprise réalisé sous WordPress, avec des plugins développés sur mesure pour répondre à ses besoins.',
    tags: ['WordPress', 'PHP', 'Plugins sur mesure'],
  },
  {
    name: 'SMA',
    period: '2025',
    type: 'Site de formation pour les professionnels de santé',
    Icon: GraduationCap,
    workMode: 'Autonomie complète',
    description:
      'Plateforme de formation réalisée sous WordPress, avec des plugins développés sur mesure.',
    tags: ['WordPress', 'PHP', 'Plugins sur mesure'],
  },
  {
    name: 'Qualibat',
    period: '2025 – 2026',
    type: 'Application métier',
    Icon: Ticket,
    workMode: 'En équipe',
    description:
      'Traitement de tickets, amélioration du cahier des charges et des maquettes, au sein d’une équipe en méthode agile (daily meetings et sprints).',
    tags: ['Ticketing', 'Cahier des charges', 'Maquettage', 'Méthode agile', 'Travail en équipe'],
  },
]

// Expérimentations : projets personnels qui montrent l'IA et le DevOps en pratique.
// `id` sert d'ancre (liens de la section « Ce qui me distingue »).
export const EXPERIMENTS = [
  {
    id: 'ce-portfolio',
    name: 'Ce portfolio',
    period: '2026',
    type: 'Site vitrine en React, livré en continu',
    Icon: Workflow,
    workMode: 'Projet personnel',
    description:
      'À chaque mise en ligne, GitHub Actions vérifie le code, construit le site puis lance un audit d’accessibilité automatique (axe-core, thèmes clair et sombre) : la moindre erreur bloque le déploiement. Objectif : WCAG 2.2 niveau AA.',
    tags: ['React', 'Vite', 'GitHub Actions', 'CI/CD', 'axe-core', 'WCAG 2.2 AA'],
    link: { label: 'Voir le code sur GitHub', url: 'https://github.com/MattNowk/portfolio' },
  },
  {
    id: 'chatbot-ia',
    name: 'Chatbot IA local',
    type: 'Assistant conversationnel sur un cas fictif',
    Icon: Bot,
    workMode: 'Projet d’entraînement',
    description:
      'Un chatbot qui s’appuie sur un modèle de langage exécuté en local, sans service cloud : les conversations ne quittent jamais la machine. Une approche adaptée aux entreprises qui ne peuvent pas confier leurs données à un service externe.',
    tags: ['IA générative', 'Modèle de langage en local', 'Chatbot', 'Confidentialité des données'],
  },
]

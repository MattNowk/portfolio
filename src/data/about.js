import {
  BookOpen,
  Clapperboard,
  Dumbbell,
  Gamepad2,
  Music,
  Plane,
  UtensilsCrossed,
} from 'lucide-react'

// Contenu de la section « À propos de moi ».

// Présentation personnelle (section « En dehors du code »). Le résumé professionnel est dans profile.js.
export const BIO = [
  'Je m’appelle Matthieu, j’ai 24 ans. Autonome, curieux et à l’aise en équipe, je cherche avant tout un environnement qui favorise la bienveillance, la cohésion d’équipe et la montée en compétences.',
]

export const HARD_SKILLS = [
  { category: 'Langages', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Java'] },
  { category: 'Frameworks et CMS', items: ['React', 'Symfony', 'Spring', 'WordPress'] },
  { category: 'Bases de données', items: ['MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB', 'NoSQL'] },
  { category: 'Mobile', items: ['Dart', 'Flutter', 'React Native'] },
  { category: 'DevOps', items: ['Docker', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Linux', 'Git'] },
  { category: 'Qualité et accessibilité', items: ['RGAA / WCAG', 'Audit axe-core', 'Tests unitaires et fonctionnels', 'PHPUnit', 'RGPD'] },
  { category: 'Outils', items: ['Jira', 'Notion', 'Trello', 'Google Cloud'] },
  { category: 'Intelligence artificielle', items: ['Outils d’IA générative', 'Usage responsable', 'Chatbot (projet d’entraînement)'] },
  { category: 'Connaissances métier', items: ['Processus de recrutement'] },
  { category: 'Autres', items: ['API REST', 'Vite', 'Figma', 'StarUML', 'WLangage'] },
]

export const SOFT_SKILLS = [
  'Autonomie',
  'Force de proposition',
  'Curiosité',
  'Capacité d’adaptation',
  'Esprit critique',
  'Esprit d’équipe',
]

export const LANGUAGES = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'Niveau intermédiaire' },
]

export const INTERESTS = [
  { label: 'Musique', Icon: Music },
  { label: 'Voyage', Icon: Plane },
  { label: 'Jeux vidéo', Icon: Gamepad2 },
  { label: 'Cinéma', Icon: Clapperboard },
  { label: 'Comics', Icon: BookOpen },
  { label: 'Sport', Icon: Dumbbell },
  { label: 'Nourriture', Icon: UtensilsCrossed },
]

// Source unique des sections : utilisée par le menu et le bouton de retour.
// L'ordre ici doit suivre l'ordre d'affichage (App.jsx).
// `inNav: false` : section non listée dans le menu (le nom renvoie déjà à l'accueil).
export const SECTIONS = [
  { id: 'accueil', label: 'Accueil', inNav: false },
  { id: 'approche', label: 'Approche' },
  { id: 'competences', label: 'Compétences' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
  { id: 'formations', label: 'Formations' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
]

export const NAV_SECTIONS = SECTIONS.filter((section) => section.inNav !== false)

export const SECTION_IDS = SECTIONS.map((section) => section.id)

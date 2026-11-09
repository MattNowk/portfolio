import portrait from '../assets/photo-de-moi-portrait.jpg'
import cartouchePhoto from '../assets/photo-de-moi-cartouche.jpg'

// Informations personnelles réutilisées à plusieurs endroits du site.
export const PROFILE = {
  firstName: 'Matthieu',
  fullName: 'Matthieu Nowak',
  role: 'Développeur web full stack, bientôt architecte web',
  pitch:
    'Je conçois et développe des applications web, de la maquette à la mise en production, principalement avec Symfony, React et WordPress. Trois années d’alternance m’ont appris à livrer des projets concrets, en autonomie comme en équipe agile.',
  availability: 'Disponible à partir du 1er décembre 2026',
  // Cartouche de l'accueil : informations clés lues en un coup d'œil.
  keyFacts: [
    { label: 'Diplôme', value: 'Bac +4 Concepteur Développeur d’Applications' },
    { label: 'En cours', value: 'Mastère Architecte Web (Bac +5), examen le 23 novembre 2026' },
    { label: 'Expérience', value: '3 ans en entreprise, en autonomie et en équipe agile' },
    { label: 'Technologies principales', value: 'Symfony, React, WordPress, Flutter' },
  ],
  photo: {
    url: portrait,
    alt: 'Portrait de Matthieu Nowak',
  },
  heroPhoto: {
    url: cartouchePhoto,
    alt: 'Matthieu Nowak, souriant, en t-shirt blanc',
  },
  email: 'matthieu_nowak@outlook.fr',
  links: {
    linkedin: 'https://www.linkedin.com/in/matthieu-nowak-48b06a204/',
    gitlab: 'https://gitlab.com/Matt_Now',
    github: 'https://github.com/MattNowk',
    backloggd: 'https://backloggd.com/u/MA2T/',
  },
  cv: {
    url: `${import.meta.env.BASE_URL}CV.pdf`,
  },
}

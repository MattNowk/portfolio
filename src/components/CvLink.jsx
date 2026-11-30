import { FileText } from 'lucide-react'
import { PROFILE } from '../data/profile.js'

// Ouvre le CV (PDF) dans un nouvel onglet ; le format est annoncé aux lecteurs d'écran.
function CvLink({ children, ...props }) {
  return (
    <a href={PROFILE.cv.url} target="_blank" rel="noopener noreferrer" {...props}>
      <FileText aria-hidden="true" />
      {children}
      <span className="sr-only"> (PDF, nouvel onglet)</span>
    </a>
  )
}

export default CvLink

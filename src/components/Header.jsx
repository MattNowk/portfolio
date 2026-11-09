import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import CvLink from './CvLink.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { PROFILE } from '../data/profile.js'
import { NAV_SECTIONS } from '../data/sections.js'
import './Header.css'

function Header({ activeId }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const burgerRef = useRef(null)
  const closeMenu = () => setIsMenuOpen(false)

  // Échap ferme le menu mobile et rend le focus au bouton qui l'a ouvert.
  useEffect(() => {
    if (!isMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        burgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="header">
      <div className="header__inner container">
        <a href="#accueil" className="header__logo" onClick={closeMenu}>
          {PROFILE.fullName}
          <span className="sr-only">, retour à l’accueil</span>
        </a>

        <nav
          id="main-nav"
          className={`header__nav ${isMenuOpen ? 'is-open' : ''}`}
          aria-label="Navigation principale"
        >
          <ul className="header__links">
            {NAV_SECTIONS.map(({ id, label }) => {
              const isActive = id === activeId
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`header__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="header__actions">
          <CvLink className="button button--small header__cv">
            <span className="header__cv-label">CV</span>
          </CvLink>
          <ThemeToggle />
          <button
            ref={burgerRef}
            type="button"
            className="icon-button header__burger"
            aria-expanded={isMenuOpen}
            aria-controls="main-nav"
            aria-label="Menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

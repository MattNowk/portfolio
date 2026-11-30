import { useEffect } from 'react'

// Fait apparaître les éléments marqués `data-reveal` quand ils entrent dans l'écran.
// Les éléments ne sont masqués que si <html> porte la classe `motion`
// (posée dans index.html seulement quand le visiteur n'a pas demandé à réduire les animations) :
// sans JavaScript ou avec animations réduites, tout reste visible.
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('motion') || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    // Un élément atteint au clavier ou par une ancre est révélé immédiatement.
    const revealOnFocus = (event) => {
      event.target.closest?.('[data-reveal]')?.classList.add('is-revealed')
    }

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    document.addEventListener('focusin', revealOnFocus)

    return () => {
      observer.disconnect()
      document.removeEventListener('focusin', revealOnFocus)
    }
  }, [])
}

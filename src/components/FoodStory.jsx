import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { PROFILE } from '../data/profile.js'
import fishAndChipsVideo from '../assets/videos/fish-and-chips.mp4'
import './FoodStory.css'

// Photo de profil qui joue la vidéo d'origine (sans son) :
// au survol à la souris, ou au toucher / clavier (Entrée, Espace).
function FoodStory() {
  const videoRef = useRef(null)
  const pointerTypeRef = useRef('')
  const [isPlaying, setIsPlaying] = useState(false)

  const play = () => {
    videoRef.current?.play().catch(() => setIsPlaying(false))
    setIsPlaying(true)
  }

  const stop = () => {
    const video = videoRef.current
    if (video) {
      video.pause()
      video.currentTime = 0
    }
    setIsPlaying(false)
  }

  const handleClick = () => {
    // À la souris, le survol gère déjà la lecture.
    if (pointerTypeRef.current === 'mouse') return
    if (isPlaying) stop()
    else play()
  }

  return (
    <figure className="food-story">
      <button
        type="button"
        className={`food-story__media ${isPlaying ? 'is-playing' : ''}`}
        aria-label="Lire la vidéo du fish and chips, sans son"
        aria-pressed={isPlaying}
        onPointerDown={(event) => (pointerTypeRef.current = event.pointerType)}
        onPointerEnter={(event) => {
          pointerTypeRef.current = event.pointerType
          if (event.pointerType === 'mouse') play()
        }}
        onPointerLeave={(event) => event.pointerType === 'mouse' && stop()}
        onKeyDown={() => (pointerTypeRef.current = 'keyboard')}
        onClick={handleClick}
      >
        <img src={PROFILE.photo.url} alt="" width="360" height="360" loading="lazy" />
        <video ref={videoRef} src={fishAndChipsVideo} muted loop playsInline preload="metadata" />
        <span className="food-story__badge" aria-hidden="true">
          <Play />
        </span>
      </button>
      <figcaption className="food-story__caption">
        Survolez ou touchez la photo pour voir la scène.
      </figcaption>
    </figure>
  )
}

export default FoodStory

import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'

const AUTOPLAY_MS = 5000

function ProjectSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)
  const count = projects.length

  const go = useCallback((i) => setIndex((i + count) % count), [count])

  // Autoplay (off when paused, or when the visitor prefers reduced motion)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count, index])

  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const diff = e.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(diff) > 50) go(index + (diff < 0 ? 1 : -1))
  }

  return (
    <section className="project-slider" aria-roledescription="carousel" aria-label="Our projects">
      <h1 className="visually-hidden">Foroly Technologies - All IT solutions</h1>
      <div className="container">
        <div
          className="slider-frame"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {projects.map((p, i) => (
              <a
                className="slide"
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-roledescription="slide"
                aria-label={`${p.label} (${i + 1} of ${count})`}
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
              >
                <img src={p.image} alt={`${p.label} website`} loading={i === 0 ? 'eager' : 'lazy'} draggable="false" />
              </a>
            ))}
          </div>

          <button type="button" className="slider-arrow prev" aria-label="Previous project" onClick={() => go(index - 1)}>
            &#8249;
          </button>
          <button type="button" className="slider-arrow next" aria-label="Next project" onClick={() => go(index + 1)}>
            &#8250;
          </button>

          <div className="slider-dots">
            {projects.map((p, i) => (
              <button
                type="button"
                key={p.href}
                className={i === index ? 'active' : undefined}
                aria-label={`Show ${p.label}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectSlider

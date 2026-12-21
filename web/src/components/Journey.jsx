import { useEffect, useRef, useState } from 'react'
import { journey } from '../data/journey.js'

function Journey() {
  const triggerRef = useRef(null)
  const timelineRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const trigger = triggerRef.current
    const timeline = timelineRef.current

    if (!trigger || !timeline) {
      return undefined
    }

    if (!('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return
        }

        const isVertical = window.matchMedia('(max-width: 900px)').matches
        const timelineBounds = timeline.getBoundingClientRect()
        const markers = timeline.querySelectorAll('.journey__marker')
        const lineStart = isVertical
          ? timelineBounds.top + 16
          : timelineBounds.left + 16
        const lineLength = isVertical
          ? timelineBounds.height - 32
          : timelineBounds.width - 32

        markers.forEach((marker) => {
          const bounds = marker.getBoundingClientRect()
          const markerPosition = isVertical
            ? bounds.top + bounds.height / 2
            : bounds.left + bounds.width / 2
          const progress =
            lineLength > 0
              ? Math.min(1, Math.max(0, (markerPosition - lineStart) / lineLength))
              : 0

          marker.style.setProperty('--marker-delay', `${progress * 1200}ms`)
        })

        setIsVisible(true)
        observer.disconnect()
      },
      { threshold: 0.3 },
    )

    observer.observe(trigger)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`journey${isVisible ? ' journey--visible' : ''}`}
      id="perjalanan"
      tabIndex="-1"
      aria-labelledby="journey-title"
    >
      <div className="journey__layout">
        <h2 className="journey__title" id="journey-title" ref={triggerRef}>
          Perjalanan
        </h2>
        <ol className="journey__timeline" ref={timelineRef}>
          {/* Urutan perjalanan mengikuti urutan data yang diberikan. */}
          {journey.map((item) => (
            <li className="journey__item" key={`${item.date}-${item.title}`}>
              <p className="journey__date">{item.date}</p>
              <span className="journey__marker" aria-hidden="true" />
              <h3 className="journey__item-title">{item.title}</h3>
              <p className="journey__org">{item.org}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Journey

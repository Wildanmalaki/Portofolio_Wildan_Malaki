import { useEffect } from 'react'
import Lenis from 'lenis'

let lenisInstance = null

export function getLenis() {
  return lenisInstance
}

function SmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const initialHash = window.location.hash
    let instance = null
    let animationFrame = 0

    function stop() {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
        animationFrame = 0
      }

      const currentInstance = instance
      instance = null

      if (currentInstance) {
        currentInstance.destroy()
        if (lenisInstance === currentInstance) {
          lenisInstance = null
        }
      }

      document.documentElement.classList.remove(
        'lenis',
        'lenis-autoToggle',
        'lenis-locked',
        'lenis-scrolling',
        'lenis-smooth',
        'lenis-stopped',
      )
    }

    function start() {
      if (motionPreference.matches || instance) {
        return
      }

      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        syncTouch: false,
      })
      instance = lenis
      lenisInstance = lenis

      if (document.querySelector('.site-nav--open, .cert-lightbox')) {
        lenis.stop()
      }

      function raf(time) {
        if (instance !== lenis) {
          return
        }
        lenis.raf(time)
        animationFrame = requestAnimationFrame(raf)
      }

      animationFrame = requestAnimationFrame(raf)
    }

    function alignInitialHash() {
      if (!initialHash || window.location.hash !== initialHash) {
        return
      }

      const target = document.getElementById(initialHash.slice(1))
      if (!target) {
        return
      }

      if (instance) {
        instance.scrollTo(target, { immediate: true })
      } else {
        target.scrollIntoView()
      }
    }

    function handleMotionPreferenceChange() {
      if (motionPreference.matches) {
        stop()
      } else {
        start()
      }
    }

    start()
    alignInitialHash()
    document.fonts.ready.then(alignInitialHash)
    motionPreference.addEventListener('change', handleMotionPreferenceChange)

    return () => {
      motionPreference.removeEventListener(
        'change',
        handleMotionPreferenceChange,
      )
      stop()
    }
  }, [])

  return null
}

export default SmoothScroll

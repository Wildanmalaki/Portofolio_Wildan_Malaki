import { useEffect } from 'react'
import { getLenis } from '../smoothScroll.js'

const clamp = (value, minimum, maximum) =>
  Math.min(maximum, Math.max(minimum, value))

function getOffsetWithin(element, ancestor) {
  let offset = 0
  let current = element

  while (current && current !== ancestor) {
    offset += current.offsetTop
    current = current.offsetParent
  }

  return offset
}

function ScrollEffects() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const desktopViewport = window.matchMedia('(min-width: 901px)')
    const works = document.querySelector('.works')
    let active = true
    let lenis = null
    let animationFrame = 0
    let heroPortrait = null
    let panelGroups = []
    let parallaxFrames = []

    function clearEffects() {
      heroPortrait?.style.removeProperty('transform')
      heroPortrait?.style.removeProperty('will-change')

      works
        ?.querySelectorAll('.project-card, .web-panel')
        .forEach((panel) => {
          panel.style.removeProperty('top')
          panel.style.removeProperty('z-index')
          panel.style.removeProperty('transform')
          panel.style.removeProperty('transform-origin')
          panel.style.removeProperty('will-change')
        })

      works
        ?.querySelectorAll('.project-card__phone, .browser-frame')
        .forEach((frame) => {
          frame.style.removeProperty('transform')
          frame.style.removeProperty('will-change')
        })
    }

    function measure() {
      clearEffects()
      heroPortrait = null
      panelGroups = []
      parallaxFrames = []

      if (motionPreference.matches || !desktopViewport.matches || !works) {
        return
      }

      heroPortrait = document.querySelector('.hero__portrait')
      heroPortrait?.style.setProperty('will-change', 'transform')

      const panelPositions = new Map()
      const projectGroups = works.querySelectorAll('.works__projects')

      projectGroups.forEach((group) => {
        const groupTop = group.getBoundingClientRect().top + window.scrollY
        const gap = Number.parseFloat(getComputedStyle(group).rowGap) || 0
        const isAppGroup =
          group.closest('.works__group')?.getAttribute('aria-labelledby') ===
          'works-apps-title'
        const panels = Array.from(group.children)
        let panelTop = groupTop

        const metrics = panels.map((panel, index) => {
          const metric = {
            element: panel,
            top: panelTop,
            height: panel.offsetHeight,
            stickyTop: 24 + 16 * index,
          }

          if (isAppGroup) {
            panel.style.top = `${metric.stickyTop}px`
            panel.style.zIndex = String(index + 1)
          }

          if (isAppGroup && index < panels.length - 1) {
            panel.style.transformOrigin = 'top center'
            panel.style.willChange = 'transform'
          }

          panelPositions.set(panel, metric)
          panelTop += metric.height + gap
          return metric
        })

        if (isAppGroup) {
          panelGroups.push(metrics)
        }
      })

      const appFrames = Array.from(
        works.querySelectorAll('.project-card__phone'),
      )
      const browserFrames = Array.from(
        works.querySelectorAll('.browser-frame'),
      )

      parallaxFrames = [
        ...appFrames.map((element, index) => ({
          element,
          factor: index % 2 === 0 ? 0.04 : 0.08,
        })),
        ...browserFrames.map((element, index) => ({
          element,
          factor: 0.04 + index * 0.02,
        })),
      ].flatMap(({ element, factor }) => {
        const panel = element.closest('.project-card, .web-panel')
        const panelMetric = panelPositions.get(panel)

        if (!panelMetric) {
          return []
        }

        const offsetTop = getOffsetWithin(element, panel)
        const isBrowserFrame = element.classList.contains('browser-frame')
        const maxOffset = isBrowserFrame
          ? Math.max(
              0,
              panelMetric.height - offsetTop - element.offsetHeight,
            )
          : Number.POSITIVE_INFINITY

        if (isBrowserFrame && maxOffset === 0) {
          return []
        }

        element.style.willChange = 'transform'
        return [
          {
            element,
            top: panelMetric.top + offsetTop,
            height: element.offsetHeight,
            factor,
            maxOffset,
          },
        ]
      })
    }

    function render() {
      animationFrame = 0

      if (motionPreference.matches || !desktopViewport.matches) {
        return
      }

      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight

      if (heroPortrait) {
        const offset = Math.min(scrollY * 0.08, 60)
        heroPortrait.style.transform = `translate(-50%, ${offset}px)`
      }

      panelGroups.forEach((panels) => {
        panels.forEach((panel, index) => {
          const nextPanel = panels[index + 1]

          if (!nextPanel) {
            return
          }

          const start =
            nextPanel.top - (panel.stickyTop + panel.height)
          const end = nextPanel.top - nextPanel.stickyTop
          const progress =
            end > start ? clamp((scrollY - start) / (end - start), 0, 1) : 1
          const scale = 1 - 0.06 * progress

          panel.element.style.transform = `scale(${scale})`
        })
      })

      parallaxFrames.forEach((frame) => {
        const travel = clamp(
          scrollY - (frame.top - viewportHeight),
          0,
          viewportHeight + frame.height,
        )
        const offset = Math.min(travel * frame.factor, frame.maxOffset)
        frame.element.style.transform = `translateY(${offset}px)`
      })
    }

    function scheduleRender() {
      if (!animationFrame) {
        animationFrame = requestAnimationFrame(render)
      }
    }

    function stop() {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
        animationFrame = 0
      }

      lenis?.off('scroll', scheduleRender)
      window.removeEventListener('scroll', scheduleRender)
      lenis = null
      clearEffects()
    }

    function start() {
      measure()
      lenis = getLenis()
      lenis?.on('scroll', scheduleRender)
      window.addEventListener('scroll', scheduleRender, { passive: true })
      scheduleRender()
    }

    function handleResize() {
      measure()
      scheduleRender()
    }

    function handleMotionPreferenceChange() {
      stop()
      if (!motionPreference.matches) {
        start()
      }
    }

    start()
    window.addEventListener('resize', handleResize)
    window.addEventListener('load', handleResize, { once: true })
    desktopViewport.addEventListener('change', handleResize)
    document.fonts.ready.then(() => {
      if (active) {
        handleResize()
      }
    })
    motionPreference.addEventListener('change', handleMotionPreferenceChange)

    return () => {
      active = false
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('load', handleResize)
      desktopViewport.removeEventListener('change', handleResize)
      motionPreference.removeEventListener(
        'change',
        handleMotionPreferenceChange,
      )
      stop()
    }
  }, [])

  return null
}

export default ScrollEffects

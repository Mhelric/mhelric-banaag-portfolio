import { useCallback, useEffect, useRef, useState } from 'react'
import { MobileHeader } from './mobile/MobileHeader'
import { MobileScrollRail } from './mobile/MobileScrollRail'
import { SLIDES } from './mobile/slides'

const HIDE_DELAY_MS = 1450

/**
 * Navigation for tablets held sideways: the desktop sections stay, but instead of the top
 * navbar they get the floating logo/theme buttons and the auto-hiding right rail from mobile.
 */
export function TabletNav() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [railVisible, setRailVisible] = useState(false)
  const hideTimerRef = useRef<number | null>(null)

  const revealRailTemporarily = useCallback(() => {
    setRailVisible(true)
    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current)
    hideTimerRef.current = window.setTimeout(() => {
      setRailVisible(false)
      hideTimerRef.current = null
    }, HIDE_DELAY_MS)
  }, [])

  // Show the rail while the page is scrolling.
  useEffect(() => {
    window.addEventListener('scroll', revealRailTemporarily, { passive: true })
    return () => {
      window.removeEventListener('scroll', revealRailTemporarily)
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current)
    }
  }, [revealRailTemporarily])

  // Highlight whichever section is crossing the middle of the screen.
  useEffect(() => {
    const sections = SLIDES.map((slide) => document.getElementById(slide.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = SLIDES.findIndex((slide) => slide.id === entry.target.id)
            if (idx !== -1) setActiveIndex(idx)
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (index: number) => {
    document.getElementById(SLIDES[index].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <MobileHeader wide onLogoClick={() => scrollToSection(0)} />
      <MobileScrollRail
        slides={SLIDES}
        activeIndex={activeIndex}
        visible={railVisible}
        onSelect={scrollToSection}
        onInteract={revealRailTemporarily}
      />
    </>
  )
}

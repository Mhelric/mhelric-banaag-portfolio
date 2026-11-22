import { useEffect, useState, type MouseEvent } from 'react'

const ROUTE_EVENT = 'app:navigate'

/** Tiny dependency-free router: tracks location.pathname and updates on push/back/forward. */
export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const sync = () => setPath(window.location.pathname)
    window.addEventListener('popstate', sync)
    window.addEventListener(ROUTE_EVENT, sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener(ROUTE_EVENT, sync)
    }
  }, [])

  return path
}

/** Client-side navigation. Supports "/path" and "/path#section". */
export function navigate(to: string) {
  const hash = to.split('#')[1]
  window.history.pushState({}, '', to)
  window.dispatchEvent(new Event(ROUTE_EVENT))

  // Start the new route at the top right away.
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  if (!hash) return

  // Jump to the hash only after the new route has rendered AND its IntersectionObservers
  // (the <Reveal> wrappers) have taken their first reading. Jumping in the same frame as the
  // mount means the observers never see the section "enter", so it stays invisible.
  window.setTimeout(() => {
    document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
  }, 80)
}

/** onClick handler for <a href> links that should navigate without a full page reload. */
export function handleLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }
  const href = event.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('/')) return
  event.preventDefault()
  navigate(href)
}

export function caseStudyPath(projectId: string) {
  return `/work/${projectId}`
}

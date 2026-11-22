import { useSyncExternalStore } from 'react'

/**
 * Which overall layout to render:
 * - 'mobile'  : phones (any orientation) and tablets held upright. Swipe deck + floating rail.
 * - 'tablet'  : touch tablets held sideways. Desktop sections, but with the floating logo/theme
 *               buttons and the auto-hiding right rail instead of the top navbar.
 * - 'desktop' : mouse/trackpad screens 1024px and wider.
 */
export type LayoutMode = 'mobile' | 'tablet' | 'desktop'

const QUERIES = {
  phone: '(max-width: 767px)',
  // Upright tablet (or a tall, narrow browser window)
  tabletPortrait: '(min-width: 768px) and (max-width: 1366px) and (orientation: portrait)',
  // Sideways touch tablet. min-height keeps landscape phones (~390-430px tall) on the mobile layout.
  tabletLandscape:
    '(min-width: 768px) and (max-width: 1366px) and (min-height: 600px) and (orientation: landscape) and (hover: none) and (pointer: coarse)',
  // Narrow non-touch window, or a landscape phone
  narrow: '(max-width: 1023px)',
} as const

const OVERRIDES: LayoutMode[] = ['mobile', 'tablet', 'desktop']

/** `?layout=tablet` (or mobile/desktop) forces a layout: handy for previewing on a laptop. */
function getOverride(): LayoutMode | null {
  const value = new URLSearchParams(window.location.search).get('layout')
  return OVERRIDES.includes(value as LayoutMode) ? (value as LayoutMode) : null
}

function getSnapshot(): LayoutMode {
  const override = getOverride()
  if (override) return override
  const matches = (q: string) => window.matchMedia(q).matches
  if (matches(QUERIES.phone) || matches(QUERIES.tabletPortrait)) return 'mobile'
  if (matches(QUERIES.tabletLandscape)) return 'tablet'
  if (matches(QUERIES.narrow)) return 'mobile'
  return 'desktop'
}

function subscribe(callback: () => void) {
  const lists = Object.values(QUERIES).map((q) => window.matchMedia(q))
  lists.forEach((mql) => mql.addEventListener('change', callback))
  return () => lists.forEach((mql) => mql.removeEventListener('change', callback))
}

function getServerSnapshot(): LayoutMode {
  return 'desktop'
}

export function useLayoutMode(): LayoutMode {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

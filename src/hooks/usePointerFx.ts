import type { PointerEvent } from 'react'

/** Effects only run for a real mouse, and never when the visitor prefers reduced motion. */
function fxEnabled(e: PointerEvent) {
  return (
    e.pointerType === 'mouse' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

const EASE = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'

/** Magnetic button: the element drifts toward the cursor while hovered, then springs back. */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  return {
    onPointerMove: (e: PointerEvent<T>) => {
      if (!fxEnabled(e)) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * strength
      const y = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.transition = 'transform 120ms ease-out'
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
    },
    onPointerLeave: (e: PointerEvent<T>) => {
      const el = e.currentTarget
      el.style.transition = EASE
      el.style.transform = ''
    },
  }
}

/** Tilt card: leans gently toward the cursor (a few degrees, not a spin). */
export function useTilt<T extends HTMLElement>(maxDeg = 6) {
  return {
    onPointerMove: (e: PointerEvent<T>) => {
      if (!fxEnabled(e)) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      el.style.transition = 'transform 120ms ease-out'
      el.style.transform = `perspective(800px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg) scale(1.03)`
    },
    onPointerLeave: (e: PointerEvent<T>) => {
      const el = e.currentTarget
      el.style.transition = EASE
      el.style.transform = ''
    },
  }
}

/**
 * Cursor spotlight for a group of cards: put it on the container and give each card the
 * `spot` class. Every card gets the cursor position, so neighbouring borders light up too.
 */
export function useSpotlight<T extends HTMLElement>() {
  return {
    onPointerMove: (e: PointerEvent<T>) => {
      if (e.pointerType !== 'mouse') return
      e.currentTarget.querySelectorAll<HTMLElement>('.spot').forEach((card) => {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      })
    },
  }
}

import { useEffect, useState } from 'react'
import type { Project } from '../data/projects'

/** In-engine captures from the current build, cycled in the little "screen" inset. */
const NEOS_QUEST_SHOTS = [
  { src: '/projects/neos-quest/shot_field_1.webp', label: 'Dawnhearth Field' },
  { src: '/projects/neos-quest/shot_house_1.webp', label: "Arthur's house" },
  { src: '/projects/neos-quest/shot_field_2.webp', label: 'The river crossing' },
  { src: '/projects/neos-quest/shot_house_2.webp', label: 'The forge' },
  { src: '/projects/neos-quest/shot_field_3.webp', label: 'Dawnhearth Field' },
]

interface GameShowcaseProps {
  project: Project
  /** Only animate / allow playback while this slide is the one on screen */
  isActive: boolean
  compact?: boolean
}

/**
 * A game "title screen" instead of a website screenshot: the key art on a CRT-style screen,
 * a blinking PRESS START that plays the in-engine trailer, and a mini screen cycling
 * real captures from the current build. The trailer only loads when the visitor asks for it.
 */
export function GameShowcase({ project, isActive, compact = false }: GameShowcaseProps) {
  const [playing, setPlaying] = useState(false)
  const [shotIdx, setShotIdx] = useState(0)
  const showPlayer = playing && isActive

  useEffect(() => {
    if (!isActive || showPlayer) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = window.setInterval(() => setShotIdx((i) => (i + 1) % NEOS_QUEST_SHOTS.length), 2600)
    return () => window.clearInterval(id)
  }, [isActive, showPlayer])

  const poster = '/projects/neos-quest/poster.webp'
  const shot = NEOS_QUEST_SHOTS[shotIdx]

  return (
    <div className="game-screen relative h-full w-full overflow-hidden bg-[#0e0c1f]">
      {showPlayer && project.trailerUrl ? (
        <>
          <video
            src={project.trailerUrl}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full bg-black object-contain"
          >
            <track kind="captions" />
          </video>
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Close trailer"
            className="pixel-font absolute top-2 right-2 z-20 rounded border-2 border-[#ffd166] bg-[#0e0c1f]/90 px-2 py-0.5 text-[11px] text-[#ffd166]"
          >
            ✕ EXIT
          </button>
        </>
      ) : (
        <>
          {/* Key art from the trailer's title card */}
          <img
            src={poster}
            alt={`${project.title} title screen`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
          />

          {/* PRESS START: plays the trailer */}
          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 z-10 flex items-end justify-center pb-[13%] focus-visible:outline-none"
            aria-label={`Play the ${project.title} trailer`}
          >
            <span className="pixel-font press-start rounded-sm border-2 border-[#ffd166] bg-[#0e0c1f]/80 px-3 py-1 text-[12px] tracking-[0.2em] text-[#ffd166] shadow-[0_0_0_2px_#0e0c1f,0_6px_0_#000] transition-transform group-hover:-translate-y-0.5 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#ffd166] sm:text-[14px]">
              ▶ PRESS START · TRAILER
            </span>
          </button>

          {/* Mini screen with real in-engine captures */}
          {!compact && (
            <figure className="pointer-events-none absolute bottom-3 left-3 z-10 w-[30%] min-w-[130px] overflow-hidden rounded-md border-2 border-[#ffd166]/80 bg-black shadow-[0_6px_0_#000]">
              <img
                key={shot.src}
                src={shot.src}
                alt=""
                className="shot-in block aspect-video w-full [image-rendering:pixelated]"
              />
              <figcaption className="pixel-font flex items-center gap-1.5 bg-[#0e0c1f] px-1.5 py-0.5 text-[9px] tracking-wider text-[#cfe8ff]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5c5c]" />
                IN-ENGINE · {shot.label.toUpperCase()}
              </figcaption>
            </figure>
          )}
        </>
      )}
    </div>
  )
}

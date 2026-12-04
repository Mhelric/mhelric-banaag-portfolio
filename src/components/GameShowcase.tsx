import { useState } from 'react'
import type { Project } from '../data/projects'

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
export function GameShowcase({ project, isActive }: GameShowcaseProps) {
  const [playing, setPlaying] = useState(false)
  const showPlayer = playing && isActive

  const poster = '/projects/neos-quest/poster.webp'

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
        </>
      )}
    </div>
  )
}

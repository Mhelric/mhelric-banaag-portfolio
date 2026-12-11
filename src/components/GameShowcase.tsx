import type { Project } from '../data/projects'

interface GameShowcaseProps {
  project: Project
  /** Auto-play muted trailer while this slide is on screen, turn off when off screen */
  isActive: boolean
  compact?: boolean
}

/**
 * Plays the in-engine game trailer automatically (muted) when this slide is on screen,
 * and unmounts the video back to the poster frame as soon as it leaves the screen.
 */
export function GameShowcase({ project, isActive }: GameShowcaseProps) {
  const poster = '/projects/neos-quest/poster.webp'

  return (
    <div className="game-screen relative h-full w-full overflow-hidden bg-[#0e0c1f]">
      {isActive && project.trailerUrl ? (
        <video
          src={project.trailerUrl}
          poster={poster}
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full bg-black object-contain"
        >
          <track kind="captions" />
        </video>
      ) : (
        <img
          src={poster}
          alt={`${project.title} title screen`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
        />
      )}
    </div>
  )
}

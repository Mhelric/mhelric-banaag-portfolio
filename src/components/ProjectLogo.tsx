import passVault from '../assets/logos/pass-vault.svg?raw'
import meruArtStudio from '../assets/logos/meru-art-studio.svg?raw'
import pokedexLens from '../assets/logos/pokedex-lens.svg?raw'
import miruSync from '../assets/logos/mirusync.svg?raw'
import loveyGames from '../assets/logos/lovey-games.svg?raw'
import neosQuest from '../assets/logos/neos-quest.svg?raw'
import paletteThief from '../assets/logos/palette-thief.svg?raw'

/** Animated SVG logos, recreated from each project's own brand mark. */
const LOGOS: Record<string, string> = {
  'pass-vault': passVault,
  'meru-art-studio': meruArtStudio,
  'pokedex-lens': pokedexLens,
  mirusync: miruSync,
  'lovey-games': loveyGames,
  'neos-quest': neosQuest,
  'palette-thief': paletteThief,
}

interface ProjectLogoProps {
  projectId: string
  className?: string
}

/**
 * Inlined (not an <img>) so the SVG's own CSS animation runs, and keyed by project so the
 * intro animation replays every time the visitor switches projects.
 */
export function ProjectLogo({ projectId, className = 'h-12 w-12' }: ProjectLogoProps) {
  const svg = LOGOS[projectId]
  if (!svg) return null
  return (
    <span
      key={projectId}
      aria-hidden="true"
      className={`block shrink-0 drop-shadow-[0_6px_16px_rgba(0,0,0,0.25)] [&>svg]:h-full [&>svg]:w-full ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

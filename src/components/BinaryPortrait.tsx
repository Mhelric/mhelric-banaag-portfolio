import { PortraitHaloFilter } from './PortraitHaloFilter'
export function BinaryPortrait() {
  return (
    <div className="relative flex justify-center">
      {/* Self-portrait illustration (vector). A soft drop-shadow traces the transparent silhouette. */}
      <PortraitHaloFilter />
      <img
        src="/mhelric-drawn.svg"
        alt="Illustrated self-portrait of Mhelric Banaag holding a laptop and stylus"
        width={1744}
        height={3570}
        decoding="async"
        fetchPriority="high"
        className="portrait-blend relative z-10 aspect-[1744/3570] h-auto w-auto max-w-[180px] max-h-[38svh] object-contain sm:max-w-[230px] sm:max-h-[44svh] lg:max-w-[320px] lg:max-h-[calc(100svh-11rem)] xl:max-h-[min(calc(100svh-10.5rem),680px)]"
      />
    </div>
  )
}

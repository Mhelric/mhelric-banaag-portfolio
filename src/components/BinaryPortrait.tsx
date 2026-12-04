export function BinaryPortrait() {
  return (
    <div className="relative flex justify-center">
      {/* Self-portrait illustration (vector). A soft drop-shadow traces the transparent silhouette. */}
      <img
        src="/mhelric-drawn.svg"
        alt="Illustrated self-portrait of Mhelric Banaag holding a laptop and stylus"
        width={875}
        height={1780}
        decoding="async"
        fetchPriority="high"
        className="relative z-10 aspect-[875/1780] h-auto w-auto max-w-[180px] max-h-[38svh] object-contain sm:max-w-[230px] sm:max-h-[44svh] lg:max-w-[320px] lg:max-h-[calc(100svh-11rem)] xl:max-h-[min(calc(100svh-10.5rem),680px)] [filter:drop-shadow(0_0_14px_rgba(79,140,255,0.18))]"
      />
    </div>
  )
}

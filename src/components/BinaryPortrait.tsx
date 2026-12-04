export function BinaryPortrait() {
  return (
    <div className="relative flex justify-center">
      {/* Self-portrait illustration (vector). A soft drop-shadow traces the transparent silhouette. */}
      <img
        src="/mhelric-drawn.svg"
        alt="Illustrated self-portrait of Mhelric Banaag holding a laptop and stylus"
        width={1540}
        height={3141}
        decoding="async"
        fetchPriority="high"
        className="relative z-10 aspect-[1540/3141] h-auto w-auto max-w-[180px] max-h-[38svh] object-contain sm:max-w-[230px] sm:max-h-[44svh] lg:max-w-[320px] lg:max-h-[calc(100svh-11rem)] xl:max-h-[min(calc(100svh-10.5rem),680px)]"
      />
    </div>
  )
}

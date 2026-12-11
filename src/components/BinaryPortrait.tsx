export function BinaryPortrait() {
  return (
    <div className="relative flex justify-center">
      <img
        src="/mhelric-hero.webp"
        alt="Illustrated portrait of Mhelric Banaag holding a laptop and stylus"
        width={573}
        height={1024}
        decoding="async"
        fetchPriority="high"
        className="relative z-10 aspect-[573/1024] h-auto w-auto max-w-[180px] max-h-[38svh] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.4)] sm:max-w-[230px] sm:max-h-[44svh] lg:max-w-[320px] lg:max-h-[calc(100svh-11rem)] xl:max-h-[min(calc(100svh-10.5rem),680px)]"
      />
    </div>
  )
}

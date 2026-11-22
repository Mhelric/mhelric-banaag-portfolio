export function BinaryPortrait() {
  return (
    <div className="relative flex justify-center">
      {/* drop-shadow traces the transparent cutout, so the glow surrounds the whole figure (matches mobile).
          clip-path trims it at the bottom edge, where the photo is cropped, so only the top and sides glow. */}
      <img
        src="/mhelric-profile.webp"
        alt="Mhelric Banaag portrait"
        width={800}
        height={1167}
        decoding="async"
        fetchPriority="high"
        className="relative z-10 hidden aspect-[1215/1773] h-auto w-auto max-w-[230px] max-h-[34svh] object-contain sm:max-w-[290px] sm:max-h-[40svh] lg:max-w-[400px] lg:max-h-[calc(100svh-12rem)] xl:max-w-[440px] xl:max-h-[min(calc(100svh-11.5rem),640px)] [filter:drop-shadow(0_0_6px_rgba(79,140,255,0.32))_drop-shadow(0_0_22px_rgba(79,140,255,0.16))] [clip-path:inset(-48px_-48px_0_-48px)] dark:block"
      />

      <img
        src="/mhelric-profile-light.webp"
        loading="lazy"
        alt="Mhelric Banaag portrait"
        width={800}
        height={1167}
        decoding="async"
        className="relative z-10 block aspect-[1215/1773] h-auto w-auto max-w-[230px] max-h-[34svh] object-contain sm:max-w-[290px] sm:max-h-[40svh] lg:max-w-[400px] lg:max-h-[calc(100svh-12rem)] xl:max-w-[440px] xl:max-h-[min(calc(100svh-11.5rem),640px)] [filter:drop-shadow(0_0_6px_rgba(37,99,235,0.22))_drop-shadow(0_0_22px_rgba(37,99,235,0.1))] [clip-path:inset(-48px_-48px_0_-48px)] dark:hidden"
      />
    </div>
  )
}

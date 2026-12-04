/**
 * The traced portrait carries a thin light fringe from its original white paper. On the dark
 * theme this filter erodes the silhouette's alpha by ~1.5px (shaving that fringe off), then
 * lays a soft dark rim so the outline sinks into the background instead of glowing.
 */
export function PortraitHaloFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="portrait-halo-trim" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="erode" radius="1.5" result="core" />
        <feComposite in="SourceGraphic" in2="core" operator="in" result="trimmed" />
        <feMorphology in="core" operator="dilate" radius="0.6" result="rimAlpha" />
        <feFlood floodColor="#0b0c10" floodOpacity="0.9" />
        <feComposite in2="rimAlpha" operator="in" result="rim" />
        <feMerge>
          <feMergeNode in="rim" />
          <feMergeNode in="trimmed" />
        </feMerge>
      </filter>
    </svg>
  )
}

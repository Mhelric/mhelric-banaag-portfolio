/**
 * A hand-drawn pen stroke that sits under a word and "draws" itself in on load.
 * Two slightly offset passes, like a quick pen scribble. Colour = text colour.
 */
export function SketchUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 24"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none absolute left-[-3%] w-[106%] overflow-visible ${className}`}
    >
      <path
        className="sketch-stroke"
        pathLength={1}
        strokeWidth={5}
        d="M4 15.5C30 10.5 58 9 86 10.2c27 1.1 53 3.4 80 3.1 10-.1 19-1 29-2.6"
      />
      <path
        className="sketch-stroke sketch-stroke-2"
        pathLength={1}
        strokeWidth={3}
        opacity={0.7}
        d="M14 19.5c26-4.2 55-5.8 84-4.8 24 .8 47 2.6 70 1.4 8-.4 15-1.2 22-2.6"
      />
    </svg>
  )
}

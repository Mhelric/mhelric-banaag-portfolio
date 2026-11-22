import type { ProjectMetric } from '../data/projects'

interface ProjectMetricsProps {
  metrics?: ProjectMetric[]
  size?: 'sm' | 'lg'
  className?: string
}

export function ProjectMetrics({ metrics, size = 'sm', className = '' }: ProjectMetricsProps) {
  if (!metrics || metrics.length === 0) return null
  const isLarge = size === 'lg'

  return (
    <dl className={`grid grid-cols-3 gap-2 ${className}`}>
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className={`rounded-xl border border-border bg-bg/60 ${isLarge ? 'px-4 py-3' : 'px-2.5 py-2'}`}
        >
          <dt className="sr-only">{metric.label}</dt>
          <dd>
            <span
              className={`block font-bold tracking-tight text-text ${isLarge ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'}`}
            >
              {metric.value}
            </span>
            <span
              aria-hidden="true"
              className={`mt-0.5 block leading-snug text-muted ${isLarge ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'}`}
            >
              {metric.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

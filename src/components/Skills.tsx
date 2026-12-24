import { SKILL_GROUPS } from '../data/skills'
import { Reveal } from './Reveal'
import { ToolsMarquee } from './ToolsMarquee'
import { useSpotlight } from '../hooks/usePointerFx'

export function Skills() {
  const spotlight = useSpotlight<HTMLDivElement>()
  return (
    <section
      id="skills"
      className="flex min-h-[100svh] scroll-mt-0 flex-col justify-center border-t border-border pt-16 pb-3 sm:pt-[4.25rem] sm:pb-4"
      aria-labelledby="skills-heading"
    >
      <Reveal>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-0.5 text-xl font-bold tracking-tight text-text sm:text-2xl lg:text-[1.75rem]"
          >
            Technical &amp; Creative Stack
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-snug text-muted">
            React and TypeScript up front, Supabase, PostgreSQL, APIs and Capacitor underneath, AI-assisted workflows for speed, and five years of commercial illustration informing every pixel.
          </p>
        </div>
      </Reveal>

      {/* Modern 2x2 Bento Grid */}
      <div {...spotlight} className="mt-2.5 grid grid-cols-1 gap-2 sm:mt-3 sm:gap-2.5 md:grid-cols-2 lg:gap-3">
        {SKILL_GROUPS.map((group, idx) => (
          <Reveal key={group.title} delayMs={idx * 90}>
            <div className="spot group flex h-full flex-col justify-between rounded-xl border border-border bg-surface/85 p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface sm:p-3 xl:rounded-2xl xl:p-4 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-text sm:text-[15px] xl:text-base">
                    {group.title}
                  </h3>

                  <span className="shrink-0 rounded-full border border-border bg-bg/70 px-2 py-0.5 text-[10px] font-medium text-muted sm:px-2.5 sm:text-[11px]">
                    {group.subtitle}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                  {group.description}
                </p>
              </div>

              <ul className="mt-2 flex flex-wrap gap-1 border-t border-border/70 pt-2 sm:gap-1.5 xl:mt-2.5 xl:pt-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-transform duration-200 hover:scale-[1.03] sm:rounded-lg sm:text-xs xl:px-2.5 ${skill.style}`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delayMs={320}>
        <ToolsMarquee />
      </Reveal>
    </section>
  )
}
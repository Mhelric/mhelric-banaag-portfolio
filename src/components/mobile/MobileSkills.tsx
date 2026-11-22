import { useState } from 'react'
import { SKILL_GROUPS } from '../../data/skills'
import { ToolsMarquee } from '../ToolsMarquee'

export function MobileSkills() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <section
      id="skills"
      aria-labelledby="mobile-skills-heading"
      className="flex h-[100svh] snap-start snap-always flex-col justify-center px-4 pt-16 pb-6"
    >
      <div>
        <p className="text-[11px] font-medium uppercase tracking-widest text-accent">
          Capabilities
        </p>
        <h2
          id="mobile-skills-heading"
          className="mt-0.5 text-xl font-bold tracking-tight text-text"
        >
          Technical &amp; Creative Stack
        </h2>
        <p className="mt-1 text-xs text-muted">
          Tap any category to inspect tools and capabilities.
        </p>
      </div>

      {/* Compact Expandable Accordion Stack */}
      <div className="mt-3.5 space-y-2">
        {SKILL_GROUPS.map((group, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={group.title}
              className={`overflow-hidden rounded-2xl border transition-colors ${
                isOpen
                  ? 'border-accent/45 bg-surface shadow-sm dark:bg-[#111216]'
                  : 'border-border bg-surface/75 dark:bg-[#111216]/75'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left transition-colors active:bg-black/5 dark:active:bg-white/5"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-text">
                    {group.title}
                  </h3>
                  <p className="text-[10px] font-medium text-accent">
                    {group.subtitle}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-xs text-muted transition-all duration-300 ease-out ${
                    isOpen ? 'rotate-180 border-accent/40 text-accent bg-accent/10' : ''
                  }`}
                >
                  ▾
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-border/70 px-3.5 pt-2.5 pb-3.5">
                    <p className="text-xs leading-relaxed text-muted">
                      {group.description}
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-transform duration-200 ${skill.style}`}
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <ToolsMarquee />
    </section>
  )
}

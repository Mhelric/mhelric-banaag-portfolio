import { useEffect, useState, useRef } from 'react'
import { useDialogFocus } from '../hooks/useDialogFocus'
import { CERTIFICATIONS, type Certification } from '../data/certifications'
import { CertificationCoverflow } from './CertificationCoverflow'
import { GitHubActivity } from './GitHubActivity'
import { Reveal } from './Reveal'
import { EXPERIENCE_ITEMS } from '../data/experience'
import { useSpotlight } from '../hooks/usePointerFx'


export function Experience() {
  const spotlight = useSpotlight<HTMLDivElement>()
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null)

  useEffect(() => {
    if (!selectedCert) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCert])

  const dialogRef0 = useRef<HTMLDivElement | null>(null)
  useDialogFocus(dialogRef0, selectedCert !== null)

  return (
    <section
      id="experience"
      className="flex min-h-[100svh] scroll-mt-0 flex-col justify-center border-t border-border pt-16 pb-12 sm:pt-[4.5rem] sm:pb-16"
      aria-labelledby="experience-heading"
    >
      <Reveal>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Experience &amp; Education
          </p>
          <h2
            id="experience-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-text sm:text-3xl"
          >
            Career &amp; Academic Background
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
            Combining a Computer Science degree and backend internship experience with an international studio contract and 4.5+ years of freelance art delivery.
          </p>
        </div>
      </Reveal>

      {/* Modern Gradient Timeline Track */}
      <div className="relative mt-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-0 before:w-px before:bg-gradient-to-b before:from-accent before:via-border before:to-transparent sm:mt-10 sm:pl-8">
        <div {...spotlight} className="space-y-4 sm:space-y-5">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 80}>
              <article className="spot group relative rounded-2xl border border-border bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:border-accent/40 hover:bg-surface sm:p-6">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[29px] h-2.5 w-2.5 rounded-full border transition-transform duration-300 group-hover:scale-125 sm:-left-[37px] ${
                    item.current
                      ? 'border-accent bg-accent shadow-[0_0_10px_rgba(79,140,255,0.6)]'
                      : 'border-muted bg-bg'
                  }`}
                />

                {/* Header Row */}
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-text sm:text-lg">
                        {item.role}
                      </h3>
                      <span className="rounded-md border border-border bg-bg/80 px-2 py-0.5 text-[11px] font-medium text-muted">
                        {item.type}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-accent sm:text-sm">
                      {item.organization}{' '}
                      <span className="font-normal text-muted">
                        · {item.location}
                      </span>
                    </p>
                  </div>

                  <span
                    className={`self-start whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] ${
                      item.current
                        ? 'border-accent/30 bg-accent/10 text-accent'
                        : 'border-border bg-bg/60 text-muted'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Skill Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/60 pt-3.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-bg/70 px-2.5 py-1 text-[11px] font-medium text-muted transition-colors group-hover:text-text/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certifications & Awards Subsection */}
      <Reveal delayMs={150}>
        <div className="mt-14 border-t border-border pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-accent">
                Credentials
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-text sm:text-2xl">
                Certifications &amp; Awards
              </h3>
            </div>
            <span className="text-xs text-muted">
              Click any certificate to inspect full size
            </span>
          </div>

          <CertificationCoverflow
            items={CERTIFICATIONS}
            onSelectCert={setSelectedCert}
          />
        </div>
      </Reveal>

      {/* GitHub Contributions Heatmap Card */}
      <Reveal delayMs={220}>
        <GitHubActivity />
      </Reveal>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          ref={dialogRef0}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-3.5">
              <div>
                <p className="text-xs font-medium text-accent">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-0.5 text-base font-bold text-text sm:text-xl"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-muted hover:text-text"
              >
                Close
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-border bg-bg">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                decoding="async"
                className="mx-auto max-h-[65svh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted">
                Signed by {selectedCert.signatory}
              </p>
              {selectedCert.pdfUrl && (
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-accent-solid px-4 py-2 text-xs font-medium text-white hover:opacity-90"
                >
                  Open Original PDF ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

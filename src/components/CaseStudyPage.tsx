import { useEffect } from 'react'
import { PROJECTS, PROJECT_PREVIEWS } from '../data/projects'
import { caseStudyPath, handleLinkClick } from '../hooks/useRoute'
import { BrandLogo } from './BrandLogo'
import { ProjectMetrics } from './ProjectMetrics'

const SITE_TITLE = 'Mhelric Banaag — Front-End Developer & Artist'

function setMetaDescription(content: string) {
  const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!tag) return null
  const previous = tag.content
  tag.content = content
  return () => {
    tag.content = previous
  }
}

export function CaseStudyPage({ projectId }: { projectId: string }) {
  const index = PROJECTS.findIndex((p) => p.id === projectId)
  const project = index >= 0 ? PROJECTS[index] : undefined

  useEffect(() => {
    if (!project) {
      document.title = `Project not found · ${SITE_TITLE}`
      return () => {
        document.title = SITE_TITLE
      }
    }
    document.title = `${project.title}: ${project.tagline} · Mhelric Banaag`
    const restoreDescription = setMetaDescription(project.summary)
    return () => {
      document.title = SITE_TITLE
      restoreDescription?.()
    }
  }, [project])

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">404</p>
        <h1 className="mt-2 text-2xl font-bold text-text">That project doesn&apos;t exist</h1>
        <a
          href="/#projects"
          onClick={handleLinkClick}
          className="mt-6 rounded-lg bg-accent-solid px-4 py-2 text-sm font-medium text-white"
        >
          See all projects
        </a>
      </main>
    )
  }

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const preview = PROJECT_PREVIEWS[project.id]
  const study = project.caseStudy

  const sections = study
    ? [
        { heading: 'The problem', body: study.problem },
        { heading: 'What I built', body: study.role },
        { heading: 'Hard parts', body: study.challenges },
        { heading: 'Outcome', body: study.outcome },
      ]
    : []

  return (
    <div className="min-h-[100svh]">
      <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="/#projects"
            onClick={handleLinkClick}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            <span aria-hidden="true">←</span> All projects
          </a>
          <a href="/" onClick={handleLinkClick} aria-label="Mhelric Banaag home" className="text-text">
            <BrandLogo className="h-5 w-auto" strokeWidth={3.2} />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">{project.category}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-5xl">{project.title}</h1>
        <p className="mt-2 text-lg text-text/80 sm:text-xl">{project.tagline}</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent-solid px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Live demo ↗
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50"
            >
              Source on GitHub ↗
            </a>
          )}
          {project.apkUrl && (
            <a
              href={project.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              Android APK ↗
            </a>
          )}
        </div>

        <ProjectMetrics metrics={project.metrics} size="lg" className="mt-8" />

        {preview && (
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
            <img
              src={preview}
              alt={`${project.title} screenshot`}
              width={960}
              height={600}
              decoding="async"
              className="w-full object-cover object-top"
            />
          </figure>
        )}

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-bold text-text sm:text-xl">{section.heading}</h2>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}

          <section>
            <h2 className="text-lg font-bold text-text sm:text-xl">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm font-medium text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav
          aria-label="More projects"
          className="mt-14 grid grid-cols-1 gap-3 border-t border-border pt-8 sm:grid-cols-2"
        >
          <a
            href={caseStudyPath(prev.id)}
            onClick={handleLinkClick}
            className="group rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/50"
          >
            <span className="text-xs text-muted">← Previous</span>
            <span className="mt-1 block font-semibold text-text group-hover:text-accent">{prev.title}</span>
            <span className="block text-sm text-muted">{prev.tagline}</span>
          </a>
          <a
            href={caseStudyPath(next.id)}
            onClick={handleLinkClick}
            className="group rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-accent/50"
          >
            <span className="text-xs text-muted">Next →</span>
            <span className="mt-1 block font-semibold text-text group-hover:text-accent">{next.title}</span>
            <span className="block text-sm text-muted">{next.tagline}</span>
          </a>
        </nav>
      </main>
    </div>
  )
}

import { ArtGallery } from './ArtGallery'
import { Contact } from './Contact'
import { Experience } from './Experience'
import { Hero } from './Hero'
import { Navbar } from './Navbar'
import { Projects } from './Projects'
import { Reveal } from './Reveal'
import { Skills } from './Skills'
import { TabletNav } from './TabletNav'

interface DesktopLayoutProps {
  /** 'tablet' = sideways touch tablet: same sections, floating buttons + auto-hiding right rail instead of the top navbar */
  variant?: 'desktop' | 'tablet'
}

/** Desktop single-page layout. Lazy-loaded so phones never download it. */
export default function DesktopLayout({ variant = 'desktop' }: DesktopLayoutProps) {
  return (
    <div className="relative z-10">
      {variant === 'tablet' ? <TabletNav /> : <Navbar />}
      <main className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Hero />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <ArtGallery />
        </Reveal>
        <Experience />
        <Skills />
        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </div>
  )
}

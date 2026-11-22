import { lazy, Suspense, useState } from 'react'
import { IntroSplash } from './components/IntroSplash'
import { MobileLayout } from './components/mobile/MobileLayout'
import { useIsMobile } from './hooks/useIsMobile'
import { useRoute } from './hooks/useRoute'

// Code-split: phones (the slower audience) only download the mobile layout up front.
// The desktop layout, custom cursor and case-study page load on demand.
const DesktopLayout = lazy(() => import('./components/DesktopLayout'))
const CustomCursor = lazy(() =>
  import('./components/CustomCursor').then((m) => ({ default: m.CustomCursor })),
)
const CaseStudyPage = lazy(() =>
  import('./components/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })),
)

function App() {
  const isMobile = useIsMobile()
  const path = useRoute()
  const caseStudyMatch = path.match(/^\/work\/([^/]+)\/?$/)
  // Only show the splash on the very first load of the home page, not on shared case-study links.
  const [showSplash] = useState(() => !caseStudyMatch)

  return (
    <div className="relative min-h-screen">
      {!isMobile && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}

      {caseStudyMatch ? (
        <div className="relative z-10">
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <CaseStudyPage projectId={decodeURIComponent(caseStudyMatch[1])} />
          </Suspense>
        </div>
      ) : (
        <>
          {showSplash && <IntroSplash />}
          {isMobile ? (
            <div className="relative z-10">
              <MobileLayout />
            </div>
          ) : (
            <Suspense fallback={<div className="min-h-[100svh]" />}>
              <DesktopLayout />
            </Suspense>
          )}
        </>
      )}
    </div>
  )
}

export default App

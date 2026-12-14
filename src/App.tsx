import { lazy, Suspense, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from '@/lib/gsap'
import { useSmoothScroll } from '@/lib/scroll'
import { Navbar } from '@/components/Navbar'
import { CustomCursor } from '@/components/CustomCursor'
import { ScrollProgress } from '@/components/ScrollProgress'

const Home = lazy(() =>
  import('@/pages/Home').then((module) => ({ default: module.Home })),
)
const CaseStudy = lazy(() =>
  import('@/pages/CaseStudy').then((module) => ({ default: module.CaseStudy })),
)
const NotFound = lazy(() =>
  import('@/pages/NotFound').then((module) => ({ default: module.NotFound })),
)

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas">
      <div className="flex flex-col items-center gap-4">
        <span className="h-9 w-9 animate-spin rounded-full border border-deep/20 border-t-deep" />
        <span className="text-[0.6rem] uppercase tracking-[0.24em] text-deep/50">
          Loading
        </span>
      </div>
    </div>
  )
}

export function App() {
  const location = useLocation()
  const { scrollToTop } = useSmoothScroll()

  useEffect(() => {
    if (location.hash) return
    scrollToTop(true)
    const first = window.setTimeout(() => ScrollTrigger.refresh(), 180)
    const second = window.setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => {
      window.clearTimeout(first)
      window.clearTimeout(second)
    }
  }, [location.pathname, scrollToTop])

  useEffect(() => {
    if (!location.hash) return
    const first = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => window.clearTimeout(first)
  }, [location.hash])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-plum focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

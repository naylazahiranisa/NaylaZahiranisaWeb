import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/hooks'
import { useSmoothScroll } from '@/lib/scroll'
import { Preloader } from '@/components/Preloader'
import { SiteFooter } from '@/components/SiteFooter'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Expertise } from '@/sections/Expertise'
import { Projects } from '@/sections/Projects'
import { Experience } from '@/sections/Experience'
import { Workflow } from '@/sections/Workflow'
import { Tools } from '@/sections/Tools'
import { Contact } from '@/sections/Contact'

export function Home() {
  const reduced = usePrefersReducedMotion()
  const location = useLocation()
  const { scrollToId } = useSmoothScroll()
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !window.sessionStorage.getItem('nz-intro-seen')
  })
  const [introDone, setIntroDone] = useState(() => !showIntro)

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem('nz-intro-seen', 'true')
    } catch {
      // Private browsing can block storage; the intro still completes.
    }
    setShowIntro(false)
    setIntroDone(true)
  }, [])

  useEffect(() => {
    document.title = 'Nayla Zahiranisa — Product, Design & Technology'
  }, [])

  useEffect(() => {
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 320)
    const secondRefresh = window.setTimeout(() => ScrollTrigger.refresh(), 1400)
    return () => {
      window.clearTimeout(refresh)
      window.clearTimeout(secondRefresh)
    }
  }, [])

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const timer = window.setTimeout(() => {
      scrollToId(id)
      ScrollTrigger.refresh()
    }, 420)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.key, scrollToId])

  useEffect(() => {
    if (reduced) setIntroDone(true)
  }, [reduced])

  return (
    <>
      <main id="main-content">
        <Hero introDone={introDone} />
        <About />
        <Expertise />
        <Projects />
        <Experience />
        <Workflow />
        <Tools />
        <Contact />
      </main>
      <SiteFooter />

      <AnimatePresence>
        {showIntro ? <Preloader key="preloader" onComplete={finishIntro} /> : null}
      </AnimatePresence>
    </>
  )
}

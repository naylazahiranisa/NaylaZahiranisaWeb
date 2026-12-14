import Lenis from 'lenis'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { usePrefersReducedMotion } from './hooks'

type ScrollContextValue = {
  lenis: Lenis | null
  scrollToId: (id: string, offset?: number) => void
  scrollToTop: (immediate?: boolean) => void
  stop: () => void
  start: () => void
}

const ScrollContext = createContext<ScrollContextValue>({
  lenis: null,
  scrollToId: () => {},
  scrollToTop: () => {},
  stop: () => {},
  start: () => {},
})

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (typeof window === 'undefined' || reduced) return

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.35,
    })

    lenisRef.current = instance
    setLenis(instance)

    const onScroll = () => ScrollTrigger.update()
    instance.on('scroll', onScroll)

    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => {})
    const timer = window.setTimeout(refresh, 500)

    return () => {
      window.clearTimeout(timer)
      gsap.ticker.remove(tick)
      instance.off('scroll', onScroll)
      instance.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [reduced])

  const scrollToId = useCallback((id: string, offset = -96) => {
    const element = document.getElementById(id)
    if (!element) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, {
        offset,
        duration: 1.4,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })
    } else {
      const top = element.getBoundingClientRect().top + window.scrollY + offset
      window.scrollTo({
        top,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      })
    }
  }, [])

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate, duration: immediate ? 0 : 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
    }
  }, [])

  const stop = useCallback(() => {
    lenisRef.current?.stop()
  }, [])

  const start = useCallback(() => {
    lenisRef.current?.start()
  }, [])

  const value = useMemo(
    () => ({ lenis, scrollToId, scrollToTop, stop, start }),
    [lenis, scrollToId, scrollToTop, stop, start],
  )

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
}

export function useSmoothScroll() {
  return useContext(ScrollContext)
}

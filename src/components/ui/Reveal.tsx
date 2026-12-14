import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/hooks'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 34,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || reduced) return

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          delay,
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            once,
          },
        },
      )
    }, element)

    return () => context.revert()
  }, [delay, once, reduced, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

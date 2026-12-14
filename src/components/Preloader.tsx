import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useSmoothScroll } from '@/lib/scroll'

type PreloaderProps = {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0)
  const { stop, start } = useSmoothScroll()

  useEffect(() => {
    document.documentElement.classList.add('overflow-hidden')
    stop()

    const duration = 1500
    const startTime = performance.now()
    let frame = 0
    let finished = false

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(Math.round(progress * 100))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)

    const timer = window.setTimeout(() => {
      if (finished) return
      finished = true
      onComplete()
    }, duration + 120)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      document.documentElement.classList.remove('overflow-hidden')
      start()
    }
  }, [onComplete, start, stop])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-canvas px-6 py-7 sm:px-10 sm:py-9"
      initial={{ opacity: 1 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[10%] top-[8%] h-[38vw] w-[38vw] max-h-[520px] max-w-[520px] rounded-full bg-lavender/40 blur-[90px]" />
        <div className="absolute bottom-[-12%] right-[4%] h-[34vw] w-[34vw] max-h-[460px] max-w-[460px] rounded-full bg-lilac/80 blur-[80px]" />
        <div className="bg-linegrid absolute inset-0 opacity-40" />
      </div>

      <div className="relative flex items-center justify-between">
        <span className="eyebrow eyebrow-plain text-[0.6rem] tracking-[0.24em]">
          Soft Lavender Dimension
        </span>
        <span className="font-display text-[0.6rem] uppercase tracking-[0.22em] text-plum/45">
          Portfolio
        </span>
      </div>

      <div className="relative flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <span className="mb-5 h-12 w-12 rounded-full border border-white/80 bg-gradient-to-br from-white/90 via-lilac to-lavender shadow-[inset_0_2px_10px_rgba(255,255,255,0.9),0_20px_40px_-22px_rgba(118,91,153,0.6)]" />
          <h1 className="font-display text-[clamp(2.6rem,9vw,6rem)] font-medium leading-[0.9] tracking-[-0.055em] text-plum">
            NAYLA
            <sup className="align-super text-[0.22em] font-medium tracking-normal text-deep">
              ®
            </sup>
          </h1>
          <p className="mt-4 font-display text-[clamp(0.6rem,1.4vw,0.72rem)] uppercase tracking-[0.32em] text-deep/60">
            Where ideas become digital experiences
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="mb-3 flex items-end justify-between">
          <span className="text-[0.62rem] uppercase tracking-[0.24em] text-plum/45">
            Preparing the experience
          </span>
          <span className="font-display text-[0.7rem] tabular-nums tracking-[0.08em] text-deep/70">
            {String(count).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-px w-full overflow-hidden bg-deep/15">
          <div
            className="h-full bg-deep transition-[width] duration-100 ease-linear"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </motion.div>
  )
}

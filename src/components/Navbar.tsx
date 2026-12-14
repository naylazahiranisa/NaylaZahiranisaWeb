import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { navItems, profile } from '@/data/site'
import { useActiveSection } from '@/lib/hooks'
import { useSmoothScroll } from '@/lib/scroll'
import { Magnetic } from '@/components/ui/Magnetic'

const sectionIds = navItems.map((item) => item.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { scrollToId, stop, start } = useSmoothScroll()
  const active = useActiveSection(sectionIds)
  const isHome = location.pathname === '/'
  const current = isHome ? active : ''
  const lastScroll = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const goingDown = y > lastScroll.current
        setHidden(goingDown && y > 640)
        lastScroll.current = y
        ticking.current = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('overflow-hidden')
    stop()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('overflow-hidden')
      start()
    }
  }, [open, start, stop])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const goTo = useCallback(
    (id: string) => {
      setOpen(false)
      start()
      if (isHome) {
        window.requestAnimationFrame(() => scrollToId(id))
      } else {
        navigate(`/#${id}`)
      }
    },
    [isHome, navigate, scrollToId, start],
  )

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="fixed inset-x-0 top-3 z-50 sm:top-4"
      >
        <nav
          aria-label="Primary"
          className="container-editorial relative mx-auto max-w-[1220px]"
        >
          <div className="glass flex h-[62px] items-center justify-between rounded-full px-3 pl-4 sm:h-[68px] sm:px-4 sm:pl-5">
            <button
              type="button"
              onClick={() => goTo('home')}
              className="group inline-flex items-center gap-2.5 rounded-full pr-2 text-left"
              aria-label="Nayla Zahiranisa — home"
            >
              <span className="relative grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-gradient-to-br from-white via-lilac to-lavender shadow-[inset_0_1px_4px_rgba(255,255,255,0.9),0_6px_16px_-8px_rgba(118,91,153,0.5)]">
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-deep to-plum ring-1 ring-white/80" />
                <span className="absolute inset-[5px] rounded-full border border-white/60" />
              </span>
              <span className="font-display text-[0.98rem] font-semibold tracking-[-0.02em] text-plum">
                NAYLA
                <sup className="ml-0.5 align-super text-[0.5rem] font-medium tracking-normal text-deep">
                  ®
                </sup>
              </span>
            </button>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {navItems.map((item) => {
                const isActive = current === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goTo(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative rounded-full px-4 py-2 text-[0.78rem] font-medium tracking-[0.01em] transition-colors duration-300 ${
                        isActive ? 'text-plum' : 'text-plum/55 hover:text-plum'
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full border border-white/90 bg-white/75 shadow-[0_4px_14px_-8px_rgba(48,40,58,0.35)]"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Magnetic className="hidden sm:block" strength={0.2}>
                <button
                  type="button"
                  onClick={() => goTo('contact')}
                  className="group inline-flex items-center gap-2 rounded-full bg-plum py-2.5 pl-4 pr-2.5 text-[0.78rem] font-semibold text-white shadow-[0_12px_26px_-14px_rgba(48,40,58,0.8)] transition-colors duration-500 hover:bg-deep"
                >
                  Let&rsquo;s Talk
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white/12 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="grid h-10 w-10 place-items-center rounded-full border border-deep/10 bg-white/60 text-plum transition-colors hover:bg-white lg:hidden"
              >
                {open ? (
                  <X className="h-4.5 w-4.5" strokeWidth={1.8} />
                ) : (
                  <Menu className="h-4.5 w-4.5" strokeWidth={1.8} />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open ? (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass-tint absolute inset-x-0 top-[calc(100%+10px)] overflow-hidden rounded-[1.75rem] p-3 lg:hidden"
              >
                <ul className="space-y-0.5">
                  {navItems.map((item, index) => {
                    const isActive = current === item.id
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => goTo(item.id)}
                          className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors ${
                            isActive ? 'bg-white/70' : 'hover:bg-white/50'
                          }`}
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-display text-[0.62rem] tracking-[0.15em] text-deep/60">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display text-xl font-medium tracking-[-0.02em] text-plum">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-deep/60"
                            strokeWidth={1.6}
                          />
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-plum px-4 py-3 text-white">
                  <div className="min-w-0">
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-lavender/70">
                      Let&rsquo;s connect
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 block truncate text-[0.8rem] font-medium text-white/90"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Send an email"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-plum/15 backdrop-blur-[2px] lg:hidden"
            tabIndex={-1}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}

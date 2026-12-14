import { motion, type Variants } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { roles } from '@/data/site'
import { usePrefersReducedMotion } from '@/lib/hooks'
import { useSmoothScroll } from '@/lib/scroll'
import { SceneFrame } from '@/components/SceneFrame'
import { Magnetic } from '@/components/ui/Magnetic'
import { ButtonInner, buttonClass } from '@/components/ui/Button'

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: EASE, delay },
  }),
}

const marqueeItems = [
  'Project Management',
  'UI/UX Design',
  'Software Engineering',
  'Product Thinking',
  'Digital Experiences',
]

type HeroProps = {
  introDone: boolean
}

export function Hero({ introDone }: HeroProps) {
  const reduced = usePrefersReducedMotion()
  const { scrollToId } = useSmoothScroll()
  const show = introDone

  const lineVariants: Variants = {
    hidden: { y: reduced ? '0%' : '112%' },
    visible: (index: number) => ({
      y: '0%',
      transition: {
        duration: reduced ? 0 : 1.08,
        ease: EASE,
        delay: reduced ? 0 : 0.12 + index * 0.09,
      },
    }),
  }

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-[-14%] top-[-18%] h-[52vw] w-[52vw] rounded-full bg-lavender/35 blur-[110px]" />
        <div className="absolute bottom-[-20%] right-[-8%] h-[46vw] w-[46vw] rounded-full bg-lilac/70 blur-[100px]" />
        <div className="absolute left-[34%] top-[30%] h-[26vw] w-[26vw] rounded-full bg-white/70 blur-[80px]" />
        <div className="bg-linegrid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_72%)]" />
        <div className="absolute right-[3%] top-[10%] hidden h-[46vw] w-[46vw] rounded-full border border-deep/[0.07] lg:block" />
        <div className="absolute right-[8%] top-[18%] hidden h-[36vw] w-[36vw] rounded-full border border-deep/[0.05] lg:block" />
      </div>

      <div className="container-editorial relative flex flex-1 items-center pb-10 pt-28 sm:pt-32 lg:pb-16 lg:pt-32">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-4">
          <div className="relative z-10 max-w-[46rem]">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={show ? 'visible' : 'hidden'}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/55 py-1.5 pl-2 pr-3.5 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-deep backdrop-blur-md sm:text-[0.62rem]">
                <span className="relative flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-4 w-4 rounded-full bg-muted/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-deep" />
                </span>
                Hello, I&rsquo;m Nayla Zahiranisa
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.65rem,7.3vw,6.6rem)] font-medium uppercase leading-[0.9] tracking-[-0.055em] text-plum">
              {['Thinking', 'Beyond', 'The Interface.'].map((line, index) => (
                <span
                  key={line}
                  className={`block overflow-hidden pb-[0.045em] ${
                    index === 2 ? 'text-[0.78em] leading-[0.94]' : ''
                  }`}
                >
                  <motion.span
                    custom={index}
                    variants={lineVariants}
                    initial="hidden"
                    animate={show ? 'visible' : 'hidden'}
                    className="block w-fit will-change-transform"
                  >
                    {index === 0 ? (
                      <>Thinking</>
                    ) : index === 1 ? (
                      <span className="text-gradient inline-block pr-[0.03em]">
                        Beyond
                      </span>
                    ) : (
                      <>
                        <span className="text-deep/45">The</span> Interface.
                      </>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              custom={0.72}
              variants={fadeUp}
              initial="hidden"
              animate={show ? 'visible' : 'hidden'}
              className="mt-7 max-w-[29rem] font-body text-[0.95rem] leading-[1.75] text-plum/65 sm:text-base"
            >
              I bring together product thinking, thoughtful design, and
              technology to create meaningful digital experiences.
            </motion.p>

            <motion.div
              custom={0.9}
              variants={fadeUp}
              initial="hidden"
              animate={show ? 'visible' : 'hidden'}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollToId('projects')}
                  className={buttonClass('primary')}
                >
                  <ButtonInner icon={<Sparkles className="h-4 w-4" />} showArrow={false}>
                    Explore My Work
                  </ButtonInner>
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollToId('contact')}
                  className={buttonClass('secondary')}
                >
                  <ButtonInner showArrow={false} icon={<ArrowUpRight className="h-4 w-4" />}>
                    Let&rsquo;s Connect
                  </ButtonInner>
                </button>
              </Magnetic>
            </motion.div>

            <motion.div
              custom={1.05}
              variants={fadeUp}
              initial="hidden"
              animate={show ? 'visible' : 'hidden'}
              className="mt-9 flex items-start gap-4 border-t border-deep/10 pt-5 lg:max-w-[32rem]"
            >
              <ArrowDown
                className="mt-0.5 h-4 w-4 shrink-0 text-deep/45"
                strokeWidth={1.6}
              />
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.57rem] font-semibold uppercase tracking-[0.19em] text-plum/55 sm:text-[0.62rem]">
                {roles.map((role, index) => (
                  <span key={role} className="inline-flex items-center gap-2.5">
                    {role}
                    {index < roles.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="h-[3px] w-[3px] rounded-full bg-deep/35"
                      />
                    ) : null}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.5, ease: EASE, delay: reduced ? 0 : 0.32 }}
            className="relative mx-auto w-full max-w-[34rem] lg:-mr-[3vw] lg:max-w-none"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/30 blur-[50px]" />

            <div className="relative h-[20rem] w-full sm:h-[30rem] lg:h-[clamp(30rem,64vh,42rem)]">
              <SceneFrame
                variant="hero"
                label="Interactive three-dimensional sculpture of a translucent lavender glass sphere, chrome rings, and floating particles."
                className="h-full w-full"
              />

              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 1.15 }}
                  className="animate-float-soft absolute left-0 top-[12%] hidden xl:block"
                  style={{ animationDelay: '-2s' }}
                >
                  <div className="glass flex items-center gap-2.5 rounded-full px-3.5 py-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white/80">
                      <MapPin className="h-3 w-3 text-deep" strokeWidth={1.7} />
                    </span>
                    <span className="text-[0.62rem] font-medium tracking-[0.04em] text-plum/70">
                      Bogor, Indonesia
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 1.3 }}
                  className="animate-float-soft absolute bottom-[18%] right-0 hidden md:block"
                  style={{ animationDelay: '-5s' }}
                >
                  <div className="glass rounded-2xl px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-deep/30" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-deep/70" />
                      </span>
                      <span className="text-[0.56rem] uppercase tracking-[0.18em] text-deep/80">
                        Open to opportunities
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-[0.82rem] font-medium tracking-[-0.01em] text-plum">
                      IT Systems Student
                    </p>
                    <p className="text-[0.65rem] text-plum/50">Cakrawala University</p>
                  </div>
                </motion.div>

                <div className="absolute bottom-[8%] left-[2%] hidden h-24 w-24 items-center justify-center sm:flex">
                  <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
                    <defs>
                      <path
                        id="hero-badge-path"
                        d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                      />
                    </defs>
                    <text className="fill-deep/45 font-display text-[6.5px] uppercase tracking-[0.3em]">
                      <textPath href="#hero-badge-path">
                        Product · Design · Technology ·
                      </textPath>
                    </text>
                  </svg>
                  <span className="absolute h-1.5 w-1.5 rounded-full bg-deep/50" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative border-y border-deep/10 bg-white/25 backdrop-blur-sm">
        <div className="overflow-hidden">
          <div className="marquee-track items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center"
                aria-hidden={copy === 1 ? 'true' : undefined}
              >
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center">
                    <span className="whitespace-nowrap px-7 py-4 font-display text-[0.65rem] uppercase tracking-[0.24em] text-plum/55 sm:px-9 sm:text-[0.7rem]">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rotate-45 bg-lavender"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="sr-only">
          Focus areas: project management, UI/UX design, and software engineering.
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-24 right-8 hidden items-center gap-3 lg:flex">
        <span className="text-[0.55rem] uppercase tracking-[0.24em] text-plum/40">
          Scroll to explore
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-deep/30 to-transparent" />
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarDays,
  Download,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { profile } from '@/data/site'
import { usePrefersReducedMotion } from '@/lib/hooks'
import { Reveal } from '@/components/ui/Reveal'
import { Magnetic } from '@/components/ui/Magnetic'
import { ButtonInner, buttonClass } from '@/components/ui/Button'
import { SectionIntro } from '@/components/ui/SectionIntro'

const details = [
  { label: 'Name', value: profile.name, icon: Sparkles },
  { label: 'Location', value: profile.location, icon: MapPin },
  { label: 'Institution', value: profile.institution, icon: GraduationCap },
  { label: 'Degree', value: profile.degree, icon: GraduationCap },
  { label: 'Study Period', value: profile.period, icon: CalendarDays },
]

export function About() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="about" className="section-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute right-[-12%] top-[18%] h-[38vw] w-[38vw] rounded-full bg-lilac/50 blur-[100px]" />
        <div className="absolute bottom-[8%] left-[-10%] h-[26vw] w-[26vw] rounded-full bg-lavender/20 blur-[90px]" />
      </div>

      <div className="container-editorial">
        <SectionIntro
          number="01"
          label="About"
          aside="A product-minded student working where planning, design, and technology overlap."
          title={
            <>
              Curious about ideas.
              <br />
              Passionate about{' '}
              <span className="text-gradient inline-block">building them.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal y={44}>
                <div className="relative mx-auto max-w-[31rem]">
                  <div className="animate-float-soft absolute -left-5 top-[18%] z-20 hidden rounded-2xl border border-white/80 bg-white/70 px-4 py-3 shadow-[0_20px_40px_-26px_rgba(48,40,58,0.4)] backdrop-blur-xl md:block">
                    <p className="text-[0.55rem] uppercase tracking-[0.2em] text-deep/60">
                      Based in
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-display text-[0.8rem] font-medium text-plum">
                      <MapPin className="h-3 w-3 text-deep" strokeWidth={1.8} />
                      Bogor, Indonesia
                    </p>
                  </div>

                  <div className="glass rounded-[2.25rem] p-2">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-white/60 bg-[radial-gradient(circle_at_30%_18%,#ffffff_0%,#f2ebfa_28%,#e6d9f5_58%,#d2bde9_100%)]">
                      <div
                        className="bg-linegrid absolute inset-0 opacity-60"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/50"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/35 blur-2xl"
                        aria-hidden="true"
                      />

                      <div className="relative flex h-full flex-col justify-between p-6">
                        <div className="flex items-start justify-between">
                          <span className="rounded-full border border-white/70 bg-white/40 px-3 py-1 text-[0.52rem] uppercase tracking-[0.22em] text-deep/70 backdrop-blur-sm">
                            Portfolio 2026
                          </span>
                          <span className="font-display text-[0.55rem] uppercase tracking-[0.2em] text-deep/45">
                            Bogor · ID
                          </span>
                        </div>

                        <div className="relative flex flex-1 items-center justify-center">
                          <motion.div
                            aria-hidden="true"
                            animate={
                              reduced
                                ? undefined
                                : {
                                    rotate: 360,
                                  }
                            }
                            transition={{
                              duration: 60,
                              ease: 'linear',
                              repeat: Infinity,
                            }}
                            className="absolute h-[78%] w-[78%] rounded-full border border-dashed border-deep/20"
                          />
                          <div
                            className="absolute h-[62%] w-[62%] rounded-full border border-white/70"
                            style={{
                              boxShadow:
                                'inset -18px -22px 50px rgba(118,91,153,0.16), inset 14px 16px 30px rgba(255,255,255,0.55)',
                            }}
                            aria-hidden="true"
                          />
                          <span
                            className="relative font-display text-[clamp(4rem,10vw,7rem)] font-medium leading-none tracking-[-0.08em] text-white/90"
                            style={{
                              textShadow:
                                '0 2px 0 rgba(255,255,255,0.5), 0 26px 40px rgba(118,91,153,0.28)',
                            }}
                          >
                            NZ
                          </span>
                          <span className="absolute right-[16%] top-[20%] h-2.5 w-2.5 rounded-full bg-white/80 shadow-[0_0_18px_rgba(255,255,255,0.9)]" />
                          <span className="absolute bottom-[22%] left-[18%] h-1.5 w-1.5 rounded-full bg-deep/40" />
                        </div>

                        <div className="flex items-end justify-between gap-3">
                          <div>
                            <p className="font-display text-[0.9rem] font-medium tracking-[-0.01em] text-plum">
                              {profile.name}
                            </p>
                            <p className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-deep/55">
                              Portrait placeholder
                            </p>
                          </div>
                          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-white/40 text-deep backdrop-blur-md">
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-tint absolute -bottom-7 right-2 z-20 rounded-2xl px-4 py-3.5 sm:right-[-1.5rem]">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute h-full w-full animate-ping rounded-full bg-deep/25" />
                        <span className="relative h-2 w-2 rounded-full bg-deep/75" />
                      </span>
                      <p className="text-[0.56rem] uppercase tracking-[0.18em] text-deep/75">
                        Currently studying
                      </p>
                    </div>
                    <p className="mt-1.5 text-[0.75rem] font-medium text-plum">
                      Information Technology System
                    </p>
                  </div>

                  <div className="absolute -left-8 bottom-16 hidden h-20 w-20 items-center justify-center lg:flex">
                    <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
                      <defs>
                        <path
                          id="about-badge-path"
                          d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                        />
                      </defs>
                      <text className="fill-deep/40 font-display text-[6px] uppercase tracking-[0.28em]">
                        <textPath href="#about-badge-path">
                          Structure · Empathy · Craft ·
                        </textPath>
                      </text>
                    </svg>
                    <span className="absolute h-1 w-1 rounded-full bg-deep/40" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-5 text-[1.02rem] leading-[1.8] text-plum/72 sm:text-[1.08rem]">
                <p>
                  I&rsquo;m an Information Technology and Systems student at{' '}
                  <span className="font-medium text-plum">
                    Cakrawala University
                  </span>{' '}
                  with a strong interest in{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 font-medium text-plum">
                      Project Management
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0.5 -z-0 h-2 bg-lavender/50"
                    />
                  </span>
                  ,{' '}
                  <span className="font-medium text-plum">UI/UX Design</span>, and{' '}
                  <span className="font-medium text-plum">
                    Software Engineering
                  </span>
                  .
                </p>
                <p>
                  I enjoy understanding problems, organizing ideas, collaborating
                  with teams, and transforming concepts into practical digital
                  solutions.
                </p>
                <p>
                  My approach combines structured project thinking, user-centered
                  design, and technical curiosity.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10 grid grid-cols-1 gap-x-8 border-t border-deep/10 pt-8 sm:grid-cols-2">
                {details.map((detail) => {
                  const Icon = detail.icon
                  return (
                    <div
                      key={detail.label}
                      className={`flex items-start gap-3.5 border-b border-deep/8 py-4 ${
                        detail.label === 'Study Period' ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-deep/10 bg-white/50 text-deep">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-deep/55">
                          {detail.label}
                        </p>
                        <p className="mt-1 text-[0.86rem] font-medium leading-snug text-plum/85">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.18}>
                  <a
                    href="/Nayla-Zahiranisa-CV.pdf"
                    download="Nayla-Zahiranisa-CV.pdf"
                    className={buttonClass('primary')}
                  >
                    <ButtonInner icon={<Download className="h-4 w-4" />} showArrow={false}>
                      Download CV
                    </ButtonInner>
                  </a>
                </Magnetic>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[0.8rem] font-medium text-deep"
                >
                  Connect on LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
                <span className="text-[0.62rem] uppercase tracking-[0.18em] text-plum/35">
                  PDF · One page
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12 rounded-[1.75rem] border border-white/70 bg-gradient-to-br from-white/70 via-lilac/40 to-lavender/20 p-6 backdrop-blur-md sm:p-7">
                <div className="flex items-center gap-2 text-deep/70">
                  <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                  <span className="text-[0.58rem] font-semibold uppercase tracking-[0.22em]">
                    What connects the work
                  </span>
                </div>
                <p className="mt-3 max-w-xl font-display text-[1.05rem] leading-[1.55] tracking-[-0.01em] text-plum/85 sm:text-[1.15rem]">
                  I move between the plan, the prototype, and the implementation
                  — keeping the people using the product at the centre of each
                  decision.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

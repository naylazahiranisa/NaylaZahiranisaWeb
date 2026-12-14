import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { workflow } from '@/data/site'
import { gsap } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/hooks'
import { useSmoothScroll } from '@/lib/scroll'
import { Reveal } from '@/components/ui/Reveal'

export function Workflow() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollToId } = useSmoothScroll()

  useLayoutEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const getDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth + 64, 0)

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.6}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`
            }
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => mm.revert()
  }, [reduced])

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f4effa_0%,#ece4f6_48%,#f8f5fc_100%)] py-20 text-plum lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-dotgrid absolute inset-0 opacity-25" />
        <div className="absolute left-[-8%] top-[18%] h-[32vw] w-[32vw] rounded-full bg-white/60 blur-[100px]" />
        <div className="absolute bottom-[-16%] right-[8%] h-[36vw] w-[36vw] rounded-full bg-lavender/35 blur-[110px]" />
        <div className="absolute right-[6%] top-[12%] h-56 w-56 rounded-full border border-deep/[0.08]" />
        <div className="absolute right-[12%] top-[24%] h-32 w-32 rounded-full border border-deep/[0.06]" />
        {[
          { left: '12%', top: '24%', size: 5, delay: '0s' },
          { left: '32%', top: '72%', size: 3, delay: '-2s' },
          { left: '58%', top: '18%', size: 4, delay: '-4s' },
          { left: '74%', top: '62%', size: 6, delay: '-1s' },
          { left: '88%', top: '38%', size: 3, delay: '-3s' },
        ].map((dot, index) => (
          <span
            key={index}
            className="animate-float-soft absolute rounded-full bg-deep/25"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      <div className="container-editorial relative w-full">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-deep/10 pt-5">
            <div className="flex items-center gap-4">
              <span className="font-display text-[0.62rem] tracking-[0.2em] text-deep/50">
                (05)
              </span>
              <span className="eyebrow eyebrow-plain">Approach</span>
            </div>
            <span className="text-[0.58rem] uppercase tracking-[0.2em] text-deep/45">
              {reduced ? 'Five stages' : 'A five-stage process'}
            </span>
          </div>
        </Reveal>

        <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.05}>
            <h2 className="max-w-[22ch] font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-plum">
              From understanding problems to{' '}
              <span className="text-gradient inline-block">creating solutions.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[19rem] lg:pb-1">
            <p className="text-[0.84rem] leading-[1.7] text-plum/55">
              A flexible structure, not a rigid checklist. The process adapts to
              the problem — but the intent stays the same.
            </p>
            <div className="mt-3 hidden items-center gap-2 text-[0.58rem] uppercase tracking-[0.18em] text-deep/45 lg:flex">
              <span>Scroll to move through</span>
              <ArrowDown className="h-3 w-3" strokeWidth={1.7} />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-10 w-full lg:mt-14">
        <div
          className={`relative ${
            reduced ? 'overflow-visible' : 'overflow-hidden'
          }`}
        >
          <div
            ref={trackRef}
            className={`track-padding relative flex gap-4 py-2 sm:gap-6 lg:gap-8 ${
              reduced
                ? 'flex-col lg:flex-col'
                : 'flex-col lg:w-max lg:flex-row'
            }`}
          >
            {workflow.map((stage, index) => (
              <div
                key={stage.number}
                className={`group relative flex shrink-0 flex-col justify-between border-t border-deep/20 pt-5 ${
                  reduced
                    ? 'w-full pb-8 lg:min-h-[17rem]'
                    : 'w-full pb-8 lg:min-h-[20rem] lg:w-[min(36vw,26rem)] lg:pb-2'
                }`}
              >
                <span
                  className="absolute -top-[3.5px] left-0 h-[7px] w-[7px] rounded-full bg-deep/60 transition-all duration-500 group-hover:w-8 group-hover:rounded-full group-hover:bg-deep/80"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  <span className="font-display text-[clamp(3rem,6vw,4.6rem)] font-light leading-none tracking-[-0.07em] text-deep/25">
                    {stage.number}
                  </span>
                  <span className="mt-1 text-[0.55rem] uppercase tracking-[0.2em] text-deep/35">
                    Stage
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="font-display text-[1.6rem] font-medium uppercase tracking-[-0.03em] text-plum sm:text-[1.8rem]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 max-w-[26rem] text-[0.85rem] leading-[1.7] text-plum/58">
                    {stage.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {stage.details.map((detail) => (
                      <li
                        key={detail}
                        className="rounded-full border border-deep/10 bg-white/35 px-2.5 py-1 text-[0.65rem] text-plum/50 backdrop-blur-sm"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[0.5rem] uppercase tracking-[0.2em] text-deep/35">
                    {String(index + 1).padStart(2, '0')} / 05
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-deep/30 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-deep/60"
                    strokeWidth={1.6}
                  />
                </div>
              </div>
            ))}

            <div
              className={`flex shrink-0 flex-col justify-between rounded-[1.5rem] border border-white/70 bg-white/45 p-6 backdrop-blur-md ${
                reduced
                  ? 'w-full lg:min-h-[17rem]'
                  : 'w-full lg:min-h-[20rem] lg:w-[20rem]'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-deep/15 bg-white/60 text-deep">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
              </div>
              <div>
                <p className="font-display text-[1.35rem] font-medium leading-snug tracking-[-0.02em] text-plum">
                  Every process starts with a conversation.
                </p>
                <p className="mt-2 text-[0.75rem] leading-relaxed text-plum/50">
                  Have a problem worth solving? I&rsquo;d like to hear about it.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToId('contact')}
                  className="link-underline mt-4 inline-flex text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-deep"
                >
                  Let&rsquo;s talk
                  <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                </button>
              </div>
              <span className="mt-5 h-px w-full bg-deep/10" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="container-editorial mt-7 flex items-center gap-3">
          <span className="text-[0.52rem] uppercase tracking-[0.2em] text-deep/40">
            01
          </span>
          <div className="relative h-px flex-1 bg-deep/15">
            <div
              ref={progressRef}
              className="absolute inset-0 origin-left bg-deep/55"
              style={{ transform: `scaleX(${reduced ? 1 : 0})` }}
            />
          </div>
          <span className="text-[0.52rem] uppercase tracking-[0.2em] text-deep/40">
            05
          </span>
        </div>
      </div>
    </section>
  )
}

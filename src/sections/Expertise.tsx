import { ArrowUpRight, Check } from 'lucide-react'
import { expertise } from '@/data/site'
import { useSmoothScroll } from '@/lib/scroll'
import { Reveal } from '@/components/ui/Reveal'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { ToolGlyph } from '@/components/ToolGlyph'
import {
  CodeVisual,
  InterfaceVisual,
  NetworkVisual,
} from '@/components/expertise/ExpertiseVisuals'

const visuals = {
  network: NetworkVisual,
  interface: InterfaceVisual,
  code: CodeVisual,
}

export function Expertise() {
  const { scrollToId } = useSmoothScroll()

  return (
    <section id="expertise" className="section-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-[45%] top-[8%] h-[34vw] w-[34vw] rounded-full bg-lilac/40 blur-[110px]" />
        <div className="absolute bottom-[20%] right-[-8%] h-[30vw] w-[30vw] rounded-full bg-lavender/25 blur-[100px]" />
      </div>

      <div className="container-editorial">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            number="02"
            label="Expertise"
            className="max-w-3xl"
            title={
              <>
                Three dimensions,
                <br />
                <span className="text-deep/45">one product mindset.</span>
              </>
            }
          />
          <Reveal delay={0.12} className="max-w-sm lg:pb-2">
            <p className="text-[0.9rem] leading-[1.75] text-plum/60">
              I work across the full shape of a product — from framing the
              problem and aligning the team, to designing the experience and
              helping it come to life.
            </p>
            <button
              type="button"
              onClick={() => scrollToId('projects')}
              className="link-underline mt-4 inline-flex text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-deep"
            >
              See it in practice
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </button>
          </Reveal>
        </div>

        <div className="mt-10 sm:mt-16">
          {expertise.map((item, index) => {
            const Visual = visuals[item.visual]
            const visualFirst = index % 2 === 0

            return (
              <div
                key={item.id}
                id={item.id}
                className="group grid gap-8 border-t border-deep/10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16"
              >
                <div
                  className={`order-2 lg:col-span-6 ${
                    visualFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <Reveal y={42}>
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-2 -top-4 font-display text-[0.55rem] uppercase tracking-[0.24em] text-deep/30"
                      >
                        Fig. {item.number}
                      </span>
                      <Visual />
                    </div>
                  </Reveal>
                </div>

                <div
                  className={`order-1 lg:col-span-6 ${
                    visualFirst
                      ? 'lg:order-2 lg:pl-4 xl:pl-8'
                      : 'lg:order-1 lg:pr-4 xl:pr-8'
                  }`}
                >
                  <Reveal delay={0.06}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[0.68rem] tracking-[0.18em] text-deep/55">
                        {item.number}
                      </span>
                      <span className="h-px w-8 bg-deep/20" />
                      <span className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-deep/65">
                        {item.kicker}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(2rem,3.7vw,3.4rem)] font-medium leading-[1] tracking-[-0.045em] text-plum">
                      {item.title}
                    </h3>

                    <p className="mt-5 max-w-xl text-[0.93rem] leading-[1.8] text-plum/62">
                      {item.summary}
                    </p>

                    <div className="mt-7">
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-deep/55">
                        Capabilities
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {item.skills.map((skill) => (
                          <li
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-full border border-deep/10 bg-white/45 px-3 py-1.5 text-[0.7rem] font-medium text-plum/70 transition-colors duration-300 hover:border-deep/25 hover:bg-white/80 hover:text-plum"
                          >
                            <Check
                              className="h-2.5 w-2.5 text-deep/50"
                              strokeWidth={2.5}
                            />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-deep/10 pt-5">
                      <span className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-deep/55">
                        Tools
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 rounded-full bg-lilac/60 px-2.5 py-1.5 text-[0.66rem] font-medium text-plum/65"
                          >
                            <ToolGlyph name={tool} className="h-3 w-3 text-deep/70" />
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-6 border-l-2 border-lavender pl-4 font-display text-[0.88rem] italic leading-relaxed text-deep/65">
                      {item.note}
                    </p>
                  </Reveal>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

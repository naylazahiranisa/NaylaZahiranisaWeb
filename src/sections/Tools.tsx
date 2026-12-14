import { ArrowUpRight, Sparkles } from 'lucide-react'
import { toolGroups } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { ToolGlyph } from '@/components/ToolGlyph'

const groupNumbers = ['01', '02', '03', '04']

export function Tools() {
  return (
    <section id="tools" className="section-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute right-[10%] top-[6%] h-[26vw] w-[26vw] rounded-full bg-lilac/50 blur-[100px]" />
        <div className="absolute bottom-[8%] left-[-6%] h-[24vw] w-[24vw] rounded-full bg-lavender/20 blur-[90px]" />
      </div>

      <div className="container-editorial">
        <SectionIntro
          number="06"
          label="Toolkit"
          aside="Tools I use to plan, design, and build — selected for the work, not for a checklist."
          title={
            <>
              A considered toolkit
              <br />
              <span className="text-deep/45">for thoughtful work.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative mb-8 hidden aspect-square w-full max-w-[18rem] items-center justify-center lg:flex">
                  <div className="absolute inset-[12%] rounded-full border border-deep/10" />
                  <div className="animate-spin-slow absolute inset-[12%] rounded-full border border-transparent border-t-deep/25" />
                  <div className="absolute inset-[26%] rounded-full border border-white/80 bg-gradient-to-br from-white/80 via-lilac/60 to-lavender/50 shadow-[inset_-10px_-12px_28px_rgba(118,91,153,0.16),inset_8px_10px_20px_rgba(255,255,255,0.8)]" />
                  <div className="absolute h-12 w-12 rounded-full bg-gradient-to-br from-white via-[#e6daf5] to-muted/60 shadow-[0_14px_24px_-12px_rgba(48,40,58,0.45)]" />
                  <div className="absolute right-[18%] top-[24%] h-2 w-2 rounded-full bg-white/90" />
                  <div className="absolute bottom-[28%] left-[20%] h-1.5 w-1.5 rounded-full bg-deep/30" />
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="rounded-[1.5rem] border border-white/70 bg-white/40 p-5 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-deep/70">
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span className="text-[0.56rem] font-semibold uppercase tracking-[0.2em]">
                      The through-line
                    </span>
                  </div>
                  <p className="mt-3 font-display text-[1rem] leading-[1.6] tracking-[-0.01em] text-plum/80">
                    The tool changes with the task. The thinking — clarity,
                    structure, empathy — stays constant.
                  </p>
                  <p className="mt-4 text-[0.7rem] leading-relaxed text-plum/45">
                    Tools listed reflect experience and coursework. No
                    proficiency scores are assumed.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-9">
              {toolGroups.map((group, groupIndex) => (
                <Reveal key={group.label} delay={groupIndex * 0.04}>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[0.58rem] tracking-[0.16em] text-deep/40">
                        {groupNumbers[groupIndex]}
                      </span>
                      <span className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-deep/65">
                        {group.label}
                      </span>
                      <span className="h-px flex-1 bg-deep/10" />
                      {groupIndex === 0 ? (
                        <span className="rounded-full border border-deep/10 bg-white/50 px-2.5 py-1 text-[0.45rem] font-semibold uppercase tracking-[0.14em] text-deep/55">
                          From CV
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                      {group.tools.map((tool) => (
                        <div
                          key={tool.name}
                          className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/75 bg-white/45 p-3 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white hover:bg-white/75 hover:shadow-[0_24px_46px_-30px_rgba(48,40,58,0.45)]"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/80 bg-gradient-to-br from-white/90 to-lilac/70 text-deep/75 shadow-sm transition-colors duration-500 group-hover:text-deep">
                            <ToolGlyph name={tool.icon} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[0.76rem] font-semibold text-plum/80">
                              {tool.name}
                            </p>
                            <p className="truncate text-[0.6rem] text-plum/40">
                              {tool.note}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="ml-auto h-3 w-3 shrink-0 text-deep/20 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-deep/50"
                            strokeWidth={1.8}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import {
  Building2,
  CalendarDays,
  GraduationCap,
  Sparkles,
} from 'lucide-react'
import { experiences, profile } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { SectionIntro } from '@/components/ui/SectionIntro'

export function Experience() {
  return (
    <section id="experience" className="section-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-[35%] top-[4%] h-[28vw] w-[28vw] rounded-full bg-lilac/40 blur-[110px]" />
        <div className="absolute bottom-[12%] right-[4%] h-[22vw] w-[22vw] rounded-full bg-lavender/20 blur-[90px]" />
      </div>

      <div className="container-editorial">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            number="04"
            label="Experience"
            className="max-w-3xl"
            title={
              <>
                Responsibility,
                <br />
                <span className="text-deep/45">practised early.</span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-xs md:pb-2">
            <p className="text-[0.85rem] leading-[1.75] text-plum/55">
              Two roles, one common thread — listening carefully, organizing
              clearly, and following through with people.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14">
          <div
            className="absolute bottom-10 left-[5px] top-2 hidden w-px bg-gradient-to-b from-deep/25 via-deep/10 to-transparent lg:block"
            aria-hidden="true"
          />

          <div className="space-y-10 lg:space-y-12">
            {experiences.map((experience, index) => (
              <Reveal key={experience.number} delay={index * 0.05} y={40}>
                <article className="relative grid gap-6 lg:grid-cols-[15rem_1fr] lg:gap-10">
                  <div className="relative lg:pl-8">
                    <span
                      className="absolute left-0 top-2 hidden h-[11px] w-[11px] rounded-full border-2 border-canvas bg-deep shadow-[0_0_0_4px_rgba(216,199,240,0.4)] lg:block"
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[0.62rem] tracking-[0.18em] text-deep/45">
                        {experience.number}
                      </span>
                      <span className="h-px w-6 bg-deep/20" />
                      <span className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-deep/60">
                        {index === 0 ? 'Professional role' : 'Leadership role'}
                      </span>
                    </div>

                    <p className="mt-4 flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.12em] text-plum/60">
                      <CalendarDays className="h-3 w-3 text-deep/50" strokeWidth={1.7} />
                      {experience.period}
                    </p>
                    <p
                      className="mt-5 font-display text-[3.4rem] font-light leading-none tracking-[-0.07em] text-deep/15"
                      aria-hidden="true"
                    >
                      {experience.year}
                    </p>
                  </div>

                  <div className="glass group relative overflow-hidden rounded-[1.75rem] p-6 transition-shadow duration-500 hover:shadow-[0_40px_80px_-44px_rgba(48,40,58,0.35)] sm:p-8">
                    <div
                      className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-lavender/20 blur-3xl"
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-tight tracking-[-0.03em] text-plum">
                            {experience.role}
                          </h3>
                          <p className="mt-1.5 flex items-center gap-2 text-[0.78rem] text-plum/55">
                            <Building2 className="h-3.5 w-3.5 text-deep/50" strokeWidth={1.6} />
                            {experience.organization}
                          </p>
                        </div>
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/50 text-deep/60">
                          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </span>
                      </div>

                      <p className="mt-5 max-w-2xl border-l-2 border-lavender pl-4 font-display text-[0.93rem] italic leading-relaxed text-deep/70">
                        {experience.summary}
                      </p>

                      <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {experience.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.8rem] leading-[1.65] text-plum/62"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-deep/40"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-deep/10 pt-4">
                        {experience.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-lilac/50 px-2.5 py-1 text-[0.58rem] font-medium text-plum/55"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-12 rounded-[1.75rem] border border-deep/10 bg-gradient-to-br from-white/60 via-lilac/30 to-lavender/20 p-6 backdrop-blur-sm sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/80 bg-white/60 text-deep">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-deep/55">
                    Education
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-medium tracking-[-0.02em] text-plum">
                    {profile.institution}
                  </h3>
                  <p className="mt-1 text-[0.78rem] text-plum/55">
                    {profile.degree}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 md:text-right">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-3 py-2 text-[0.68rem] font-medium text-deep/70">
                  <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {profile.period}
                </span>
                <span className="hidden text-[0.58rem] uppercase tracking-[0.16em] text-plum/35 sm:block">
                  Bogor, Indonesia
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/ui/Reveal'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { Tilt } from '@/components/ui/Magnetic'
import { ProjectVisual } from '@/components/ProjectVisual'
import { useSmoothScroll } from '@/lib/scroll'

const spans = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-24',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-24',
]

const ratios = [
  'aspect-[4/3] lg:aspect-[16/11]',
  'aspect-[4/3] lg:aspect-[4/5]',
  'aspect-[4/3] lg:aspect-[4/5]',
  'aspect-[4/3] lg:aspect-[16/11]',
]

export function Projects() {
  const { scrollToId } = useSmoothScroll()

  return (
    <section id="projects" className="section-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-[-10%] top-[10%] h-[32vw] w-[32vw] rounded-full bg-lavender/25 blur-[110px]" />
        <div className="absolute bottom-[4%] right-[-6%] h-[36vw] w-[36vw] rounded-full bg-lilac/50 blur-[120px]" />
      </div>

      <div className="container-editorial">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            number="03"
            label="Selected projects"
            className="max-w-3xl"
            title={
              <>
                Work that starts
                <br />
                <span className="text-deep/45">with understanding.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="shrink-0 md:pb-2">
            <div className="flex items-end gap-6">
              <div>
                <p className="font-display text-[0.6rem] uppercase tracking-[0.24em] text-deep/45">
                  Selected
                </p>
                <p className="font-display text-5xl font-light tracking-[-0.06em] text-plum/80">
                  04
                </p>
              </div>
              <p className="mb-1 max-w-[13rem] text-[0.72rem] leading-relaxed text-plum/50">
                Concept and academic projects, documented from problem to
                proposal.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-10">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              className={spans[index]}
              delay={(index % 2) * 0.06}
              y={48}
            >
              <Tilt max={5} className="h-full [transform-style:preserve-3d]">
                <Link
                  to={`/work/${project.slug}`}
                  className="group block focus-visible:outline-offset-8"
                >
                  <div className="relative overflow-hidden rounded-[2rem]">
                    <div
                      className={`${ratios[index]} w-full overflow-hidden rounded-[2rem] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]`}
                    >
                      <ProjectVisual project={project} />
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-plum/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="glass absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-deep/70">
                      {project.tagline}
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-2 font-display text-[clamp(3.5rem,6vw,5.5rem)] font-light leading-none tracking-[-0.07em] text-white/55"
                    >
                      {project.number}
                    </span>

                    <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full border border-white/80 bg-white/70 text-plum opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="mt-5 flex gap-4 sm:gap-6">
                    <span className="pt-1 font-display text-[0.68rem] tracking-[0.18em] text-deep/40">
                      {project.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-[clamp(1.45rem,2.7vw,2.1rem)] font-medium leading-tight tracking-[-0.035em] text-plum">
                          {project.shortTitle}
                        </h3>
                        <span className="text-[0.55rem] uppercase tracking-[0.18em] text-deep/45">
                          {project.stage}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-deep/55">
                        {project.category}
                      </p>
                      <p className="mt-3 max-w-[42rem] text-[0.82rem] leading-[1.7] text-plum/55">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-deep/10 bg-white/40 px-2.5 py-1 text-[0.58rem] font-medium text-plum/55"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="ml-auto hidden items-center gap-1 text-[0.65rem] font-semibold text-deep/60 transition-colors group-hover:text-deep sm:inline-flex">
                          View case study
                          <ArrowUpRight
                            className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={2}
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col gap-5 rounded-[1.75rem] border border-deep/10 bg-white/35 px-6 py-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-plum">
                Curious how the thinking comes together?
              </p>
              <p className="mt-1 text-[0.8rem] text-plum/50">
                Each case study walks through the problem, process, and proposed
                solution.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-deep/15 bg-white/50 px-5 py-2.5 text-[0.75rem] font-semibold text-plum transition-colors hover:border-deep/30 hover:bg-white sm:self-auto"
            >
              Start a conversation
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

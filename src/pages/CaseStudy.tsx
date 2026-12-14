import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
} from 'lucide-react'
import { getProject, projects, type Project } from '@/data/projects'
import { useActiveSection } from '@/lib/hooks'
import { useSmoothScroll } from '@/lib/scroll'
import { CaseStudyVisual } from '@/components/CaseStudyVisual'
import { ProjectVisual } from '@/components/ProjectVisual'
import { SiteFooter } from '@/components/SiteFooter'
import { Magnetic } from '@/components/ui/Magnetic'
import { Reveal } from '@/components/ui/Reveal'
import { ButtonInner, buttonClass } from '@/components/ui/Button'
import { NotFound } from '@/pages/NotFound'

const SECTION_IDS = [
  'overview',
  'problem',
  'goals',
  'research',
  'journey',
  'process',
  'solution',
  'tools',
] as const

const SECTIONS = [
  { id: 'overview', number: '01', label: 'Overview' },
  { id: 'problem', number: '02', label: 'Problem' },
  { id: 'goals', number: '03', label: 'Goals' },
  { id: 'research', number: '04', label: 'Research' },
  { id: 'journey', number: '05', label: 'Journey' },
  { id: 'process', number: '06', label: 'Process' },
  { id: 'solution', number: '07', label: 'Solution' },
  { id: 'tools', number: '08', label: 'Tools & notes' },
] as const

const DEFAULT_TITLE = 'Nayla Zahiranisa — Product, Design & Technology'

type SectionHeadingProps = {
  number: string
  label: string
  title: string
  description?: string
}

function SectionHeading({ number, label, title, description }: SectionHeadingProps) {
  return (
    <div>
      <Reveal>
        <div className="flex items-center gap-4 border-t border-deep/10 pt-5">
          <span className="font-display text-[0.62rem] tracking-[0.2em] text-deep/50">
            ({number})
          </span>
          <span className="eyebrow eyebrow-plain">{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-[22ch] font-display text-[clamp(1.9rem,3.5vw,3.1rem)] font-medium leading-[1.04] tracking-[-0.04em] text-plum">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-2xl text-[0.9rem] leading-[1.75] text-plum/58">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}

function TargetCards({ project }: { project: Project }) {
  if (!project.targets?.length) return null

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        {project.targets.map((target) => (
          <div key={target.label} className="glass rounded-2xl p-4 sm:p-5">
            <p className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-deep/50">
              Proposed target
            </p>
            <p className="mt-2 font-display text-[2rem] font-light leading-none tracking-[-0.05em] text-plum">
              {target.value}
            </p>
            <p className="mt-2 text-[0.72rem] leading-snug text-plum/60">
              {target.label}
            </p>
            <p className="mt-3 border-t border-deep/8 pt-2 text-[0.5rem] uppercase tracking-[0.12em] text-plum/35">
              {target.note}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[0.62rem] leading-relaxed text-plum/40">
        These figures describe intended project targets for the concept. They are
        not measured or verified outcomes.
      </p>
    </div>
  )
}

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProject(slug) : undefined
  const { scrollToId } = useSmoothScroll()
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!project) {
      document.title = 'Page not found — Nayla Zahiranisa'
      return
    }

    document.title = `${project.shortTitle} — Case Study · Nayla Zahiranisa`

    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content') ?? ''
    if (meta) {
      meta.setAttribute(
        'content',
        `${project.shortTitle} — ${project.category}. ${project.description}`,
      )
    }

    return () => {
      document.title = DEFAULT_TITLE
      if (meta) meta.setAttribute('content', previous)
    }
  }, [project])

  if (!project) {
    return <NotFound />
  }

  const index = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(index + 1) % projects.length]

  return (
    <>
      <main id="main-content">
        <article>
          <CaseHero project={project} />

          <div className="container-editorial">
            <div className="grid gap-10 pb-20 pt-12 lg:grid-cols-[15rem_1fr] lg:gap-14 lg:pb-28">
              <CaseIndex
                project={project}
                active={active}
                onNavigate={(id) => scrollToId(id)}
              />

              <div className="min-w-0 space-y-16 lg:space-y-20">
                <section id="overview" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    label="Overview"
                    title="A closer look at the project."
                  />
                  <div className="mt-8 space-y-4">
                    {project.overview.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 28)}
                        className="max-w-[42rem] text-[0.93rem] leading-[1.8] text-plum/62"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-deep/10 bg-deep/10 sm:grid-cols-3">
                    <div className="bg-canvas/90 p-4">
                      <p className="text-[0.5rem] uppercase tracking-[0.18em] text-deep/50">
                        Category
                      </p>
                      <p className="mt-1.5 text-[0.76rem] leading-snug text-plum/70">
                        {project.category}
                      </p>
                    </div>
                    <div className="bg-canvas/90 p-4">
                      <p className="text-[0.5rem] uppercase tracking-[0.18em] text-deep/50">
                        Stage
                      </p>
                      <p className="mt-1.5 text-[0.76rem] leading-snug text-plum/70">
                        {project.stage}
                      </p>
                    </div>
                    <div className="bg-canvas/90 p-4">
                      <p className="text-[0.5rem] uppercase tracking-[0.18em] text-deep/50">
                        Focus
                      </p>
                      <p className="mt-1.5 text-[0.76rem] leading-snug text-plum/70">
                        {project.tags.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {project.targets?.length ? (
                    <div className="mt-10">
                      <p className="mb-4 flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-deep/55">
                        <Sparkles className="h-3 w-3" strokeWidth={1.8} />
                        Project targets
                      </p>
                      <TargetCards project={project} />
                    </div>
                  ) : null}
                </section>

                <section id="problem" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    label="The problem"
                    title="Where the friction begins."
                  />
                  <p className="mt-6 max-w-[42rem] text-[0.93rem] leading-[1.8] text-plum/62">
                    {project.problem.intro}
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {project.problem.points.map((point, pointIndex) => (
                      <Reveal key={point.title} delay={pointIndex * 0.05}>
                        <div className="h-full rounded-2xl border border-deep/10 bg-white/45 p-5">
                          <span className="font-display text-[0.6rem] tracking-[0.16em] text-deep/40">
                            {String(pointIndex + 1).padStart(2, '0')}
                          </span>
                          <h3 className="mt-3 font-display text-[1rem] font-medium leading-snug tracking-[-0.02em] text-plum">
                            {point.title}
                          </h3>
                          <p className="mt-2 text-[0.78rem] leading-[1.7] text-plum/55">
                            {point.body}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </section>

                <section id="goals" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    label="Project goals"
                    title="What the work set out to achieve."
                  />
                  <ol className="mt-8 divide-y divide-deep/10 border-y border-deep/10">
                    {project.goals.map((goal, goalIndex) => (
                      <li
                        key={goal}
                        className="flex items-start gap-4 py-4 sm:gap-6"
                      >
                        <span className="mt-0.5 font-display text-[0.62rem] tracking-[0.16em] text-deep/45">
                          {String(goalIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[0.88rem] leading-[1.7] text-plum/65">
                          {goal}
                        </span>
                        <Check
                          className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 text-deep/35"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </li>
                    ))}
                  </ol>
                </section>

                <section id="research" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    label="Research direction"
                    title="Understanding before designing."
                    description={project.research.intro}
                  />
                  <div className="mt-8">
                    <CaseStudyVisual
                      project={project}
                      variant="research"
                      label="Discovery notes, synthesis, and opportunity framing"
                    />
                  </div>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {project.research.points.map((point) => (
                      <div
                        key={point.title}
                        className="rounded-2xl border border-deep/10 bg-white/40 p-5"
                      >
                        <h3 className="font-display text-[0.92rem] font-medium tracking-[-0.02em] text-plum">
                          {point.title}
                        </h3>
                        <p className="mt-2 text-[0.76rem] leading-[1.7] text-plum/55">
                          {point.body}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 border-l-2 border-lavender pl-4 text-[0.76rem] italic leading-relaxed text-deep/60">
                    {project.research.note}
                  </p>
                </section>

                <section id="journey" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    label="User journey"
                    title="The path from first contact to outcome."
                  />
                  <div className="mt-8">
                    <CaseStudyVisual
                      project={project}
                      variant="journey"
                      label="End-to-end journey, states, and handoffs"
                    />
                  </div>
                  <ol className="relative mt-10 space-y-6">
                    <span
                      aria-hidden="true"
                      className="absolute bottom-5 left-[1.05rem] top-5 w-px bg-gradient-to-b from-deep/25 via-deep/12 to-transparent"
                    />
                    {project.journey.map((step) => (
                      <li key={step.step} className="relative flex gap-5">
                        <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/80 bg-white/80 font-display text-[0.58rem] font-semibold text-deep shadow-sm backdrop-blur-md">
                          {step.step}
                        </span>
                        <div className="pt-1.5">
                          <h3 className="font-display text-[1rem] font-medium tracking-[-0.02em] text-plum">
                            {step.title}
                          </h3>
                          <p className="mt-1 max-w-xl text-[0.8rem] leading-[1.7] text-plum/55">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                <section id="process" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    label="Process"
                    title="How the concept took shape."
                  />
                  <div className="mt-8">
                    <CaseStudyVisual
                      project={project}
                      variant="wireframe"
                      label="Wireframe and interface direction"
                    />
                  </div>
                  <div className="mt-10 grid gap-3 sm:grid-cols-2">
                    {project.process.map((step, stepIndex) => (
                      <Reveal key={step.title} delay={stepIndex * 0.04}>
                        <div className="flex h-full flex-col rounded-2xl border border-deep/10 bg-white/45 p-5">
                          <div className="flex items-center justify-between">
                            <span className="font-display text-[0.6rem] tracking-[0.16em] text-deep/40">
                              Step {String(stepIndex + 1).padStart(2, '0')}
                            </span>
                            <span
                              aria-hidden="true"
                              className="h-px w-8 bg-deep/15"
                            />
                          </div>
                          <h3 className="mt-3 font-display text-[1rem] font-medium tracking-[-0.02em] text-plum">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-[0.78rem] leading-[1.7] text-plum/55">
                            {step.description}
                          </p>
                          <p className="mt-auto flex items-start gap-2 border-t border-deep/8 pt-3 text-[0.62rem] leading-relaxed text-deep/55">
                            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-deep/40" />
                            {step.deliverable}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </section>

                <section id="solution" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    label="Proposed solution"
                    title="The direction the project points toward."
                    description={project.solution.intro}
                  />
                  <div className="mt-8">
                    <CaseStudyVisual
                      project={project}
                      variant="screens"
                      label="Key screens and interface states"
                    />
                  </div>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {project.solution.features.map((feature, featureIndex) => (
                      <div
                        key={feature.title}
                        className="group rounded-2xl border border-deep/10 bg-white/40 p-5 transition-colors hover:bg-white/60"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="grid h-6 w-6 place-items-center rounded-full bg-lilac/70 text-deep/60">
                            <span className="font-display text-[0.5rem] font-semibold">
                              {String(featureIndex + 1).padStart(2, '0')}
                            </span>
                          </span>
                          <h3 className="font-display text-[0.95rem] font-medium tracking-[-0.02em] text-plum">
                            {feature.title}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-[0.78rem] leading-[1.7] text-plum/55">
                          {feature.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="tools" className="scroll-mt-28">
                  <SectionHeading
                    number="08"
                    label="Tools & notes"
                    title="What supported the work."
                  />
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-deep/10 bg-white/45 p-5">
                      <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/55">
                        Design
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tools.design.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-deep/10 bg-lilac/40 px-3 py-1.5 text-[0.68rem] font-medium text-plum/65"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-deep/10 bg-white/45 p-5">
                      <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/55">
                        Technology
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tools.technology.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-deep/10 bg-lilac/40 px-3 py-1.5 text-[0.68rem] font-medium text-plum/65"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-deep/10 bg-gradient-to-br from-white/60 via-lilac/30 to-lavender/20 p-5 sm:p-6">
                    <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/55">
                      A note on this case study
                    </p>
                    <p className="mt-2.5 max-w-[42rem] text-[0.82rem] leading-[1.75] text-plum/60">
                      {project.disclaimer}
                    </p>
                  </div>

                  <Reveal>
                    <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-plum px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7">
                      <div>
                        <p className="font-display text-[1.05rem] font-medium tracking-[-0.02em]">
                          Want to talk through the thinking?
                        </p>
                        <p className="mt-1 text-[0.76rem] text-white/50">
                          Happy to walk through the process, decisions, and next
                          steps.
                        </p>
                      </div>
                      <Magnetic strength={0.15}>
                        <Link to="/#contact" className={buttonClass('light', 'shrink-0')}>
                          <ButtonInner>Get in touch</ButtonInner>
                        </Link>
                      </Magnetic>
                    </div>
                  </Reveal>
                </section>
              </div>
            </div>
          </div>

          {nextProject ? (
            <NextProject project={nextProject} />
          ) : null}
        </article>
      </main>
      <SiteFooter />
    </>
  )
}

function CaseHero({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.slug === project.slug) + 1

  return (
    <header className="relative isolate overflow-hidden pb-12 pt-24 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 82% 8%, rgba(255,255,255,0.9) 0%, ${project.theme.a} 24%, ${project.theme.b} 52%, rgba(248,246,252,0) 78%)`,
          }}
        />
        <div className="bg-linegrid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_70%)]" />
        <div className="absolute -left-[12%] top-[30%] h-[34vw] w-[34vw] rounded-full bg-white/60 blur-[100px]" />
      </div>

      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-2 rounded-full border border-deep/12 bg-white/45 px-3.5 py-2 text-[0.66rem] font-semibold text-plum/65 backdrop-blur-md transition-colors hover:border-deep/25 hover:bg-white/75 hover:text-plum"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-0.5"
              strokeWidth={1.8}
            />
            All projects
          </Link>
          <div className="flex items-center gap-3 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-deep/50">
            <span>Case study</span>
            <span className="h-px w-6 bg-deep/20" />
            <span className="font-display tracking-[0.16em] text-deep/70">
              {project.number} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="mt-9 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-deep/70 backdrop-blur-sm">
                {project.tagline}
              </span>
              <span className="text-[0.58rem] uppercase tracking-[0.14em] text-plum/45">
                {project.stage}
              </span>
            </div>

            <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.35rem,5.4vw,4.7rem)] font-medium leading-[0.98] tracking-[-0.052em] text-plum">
              {project.shortTitle}
            </h1>
            <p className="mt-2 max-w-[34rem] font-display text-[0.78rem] uppercase tracking-[0.14em] text-deep/55">
              {project.category}
            </p>
            <p className="mt-5 max-w-[36rem] font-body text-[0.93rem] leading-[1.8] text-plum/62">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-deep/10 bg-white/40 px-3 py-1.5 text-[0.62rem] font-medium text-plum/60"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-7 flex items-center gap-2 border-t border-deep/10 pt-4 text-[0.56rem] uppercase tracking-[0.18em] text-plum/40">
              <span className="h-1 w-1 rounded-full bg-deep/50" />
              Concept documentation — explore the full process below
            </p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/25 blur-[50px]" />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/70 shadow-[0_40px_90px_-50px_rgba(48,40,58,0.45)]">
              <ProjectVisual project={project} />
            </div>
            <div className="glass absolute -bottom-4 left-4 flex items-center gap-2.5 rounded-full px-3.5 py-2 sm:left-6">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-plum text-white">
                <span className="font-display text-[0.5rem] font-semibold">
                  {project.number}
                </span>
              </span>
              <div>
                <p className="text-[0.45rem] uppercase tracking-[0.16em] text-deep/45">
                  Selected project
                </p>
                <p className="text-[0.62rem] font-semibold text-plum/70">
                  {String(index).padStart(2, '0')} of {String(projects.length).padStart(2, '0')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

type CaseIndexProps = {
  project: Project
  active: string
  onNavigate: (id: string) => void
}

function CaseIndex({ project, active, onNavigate }: CaseIndexProps) {
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="rounded-2xl border border-deep/10 bg-white/35 p-4 backdrop-blur-sm sm:p-5">
        <div className="flex items-center justify-between">
          <p className="text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-deep/50">
            Contents
          </p>
          <span className="font-display text-[0.58rem] tracking-[0.14em] text-deep/40">
            08
          </span>
        </div>

        <nav aria-label="Case study sections" className="mt-3.5">
          <ul className="grid grid-cols-2 gap-0.5 lg:grid-cols-1">
            {SECTIONS.map((section) => {
              const isActive = active === section.id
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(section.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      isActive
                        ? 'bg-white/70 text-plum shadow-[0_4px_14px_-10px_rgba(48,40,58,0.4)]'
                        : 'text-plum/50 hover:bg-white/40 hover:text-plum/80'
                    }`}
                  >
                    <span
                      className={`font-display text-[0.52rem] tracking-[0.1em] ${
                        isActive ? 'text-deep/70' : 'text-deep/35'
                      }`}
                    >
                      {section.number}
                    </span>
                    <span className="text-[0.72rem] font-medium">
                      {section.label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-4 border-t border-deep/10 pt-4">
          <p className="text-[0.45rem] uppercase tracking-[0.18em] text-deep/40">
            Project stage
          </p>
          <p className="mt-1 text-[0.68rem] leading-snug text-plum/60">
            {project.stage}
          </p>
        </div>

        <Link
          to="/#projects"
          className="group mt-4 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold text-deep/60 transition-colors hover:text-deep"
        >
          Back to all projects
          <ArrowUpRight
            className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </aside>
  )
}

function NextProject({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden border-t border-deep/10">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute bottom-[-30%] left-1/2 h-[40vw] w-[40vw] -translate-x-1/2 rounded-full bg-lilac/40 blur-[100px]" />
      </div>
      <div className="container-editorial py-14 sm:py-16">
        <Link
          to={`/work/${project.slug}`}
          className="group grid items-center gap-6 rounded-[2rem] border border-deep/10 bg-white/40 p-4 transition-colors hover:bg-white/60 sm:p-6 lg:grid-cols-[1fr_20rem] lg:gap-10"
        >
          <div className="order-2 lg:order-1">
            <p className="flex items-center gap-2 text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/55">
              Next case study
              <ArrowRight className="h-3 w-3" strokeWidth={2} />
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.9rem)] font-medium leading-[1.04] tracking-[-0.04em] text-plum">
              {project.shortTitle}
            </h2>
            <p className="mt-2 max-w-xl text-[0.82rem] leading-[1.7] text-plum/55">
              {project.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-semibold text-deep/70">
              View case study
              <span className="grid h-8 w-8 place-items-center rounded-full border border-deep/15 bg-white/60 transition-transform duration-500 group-hover:translate-x-1">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </span>
          </div>

          <div className="order-1 aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/70 lg:order-2">
            <ProjectVisual project={project} />
          </div>
        </Link>
      </div>
    </section>
  )
}

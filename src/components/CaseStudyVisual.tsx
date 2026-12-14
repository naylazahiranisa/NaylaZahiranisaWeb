import { ArrowRight, Layers, MousePointer2, ScanLine } from 'lucide-react'
import type { Project } from '@/data/projects'

type Variant = 'research' | 'journey' | 'wireframe' | 'screens'

type Props = {
  project: Project
  variant: Variant
  label: string
}

export function CaseStudyVisual({ project, variant, label }: Props) {
  const { theme } = project

  return (
    <figure className="relative">
      <div
        className="relative overflow-hidden rounded-[1.75rem] border border-white/70 p-4 sm:p-6"
        style={{
          background: `radial-gradient(circle at 78% 12%, rgba(255,255,255,0.95) 0%, ${theme.a} 32%, ${theme.b} 68%, ${theme.c} 100%)`,
        }}
      >
        <div className="bg-linegrid absolute inset-0 opacity-25" aria-hidden="true" />
        <div
          className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/60"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between">
          <span className="rounded-full border border-white/70 bg-white/45 px-2.5 py-1 text-[0.48rem] font-semibold uppercase tracking-[0.16em] text-deep/60 backdrop-blur-sm">
            Visual placeholder
          </span>
          <span className="hidden text-[0.46rem] uppercase tracking-[0.16em] text-deep/40 sm:block">
            {project.shortTitle}
          </span>
        </div>

        <div className="relative mt-5 min-h-[15rem] sm:min-h-[18rem]">
          {variant === 'research' ? <ResearchArt /> : null}
          {variant === 'journey' ? <JourneyArt project={project} /> : null}
          {variant === 'wireframe' ? <WireframeArt /> : null}
          {variant === 'screens' ? <ScreensArt /> : null}
        </div>

        <figcaption className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/50 pt-3">
          <span className="text-[0.6rem] font-medium text-plum/55">{label}</span>
          <span className="text-[0.48rem] uppercase tracking-[0.14em] text-deep/35">
            Final artefact to be added
          </span>
        </figcaption>
      </div>
    </figure>
  )
}

const stickyNotes = [
  'Context',
  'Behaviour',
  'Friction',
  'Need',
  'Idea',
  'Validation',
]

function ResearchArt() {
  return (
    <div className="grid h-full gap-3 sm:grid-cols-[1fr_0.7fr]">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {stickyNotes.map((note, index) => (
          <div
            key={note}
            className="flex min-h-[4.6rem] flex-col justify-between rounded-xl border border-white/70 bg-white/55 p-2.5 backdrop-blur-sm"
            style={{
              transform: `rotate(${(index % 3 - 1) * 1.4}deg)`,
            }}
          >
            <span className="text-[0.4rem] uppercase tracking-[0.12em] text-deep/40">
              Note {index + 1}
            </span>
            <span className="text-[0.58rem] font-medium text-plum/60">
              {note}
            </span>
            <span className="mt-1 h-1 w-2/3 rounded-full bg-deep/15" />
          </div>
        ))}
      </div>

      <div className="glass flex flex-col justify-between rounded-xl p-3">
        <div className="flex items-center gap-1.5 text-deep/55">
          <ScanLine className="h-3 w-3" strokeWidth={1.6} />
          <span className="text-[0.45rem] uppercase tracking-[0.14em]">
            Synthesis
          </span>
        </div>
        <div className="space-y-2 py-3">
          {[0, 1, 2].map((row) => (
            <div key={row}>
              <div className="h-1.5 w-2/3 rounded-full bg-deep/20" />
              <div className="mt-1 h-1 w-full rounded-full bg-deep/10" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg bg-deep/85 px-2.5 py-1.5 text-white">
          <span className="text-[0.45rem] uppercase tracking-[0.1em]">
            Opportunity
          </span>
          <ArrowRight className="h-2.5 w-2.5" />
        </div>
      </div>
    </div>
  )
}

function JourneyArt({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="relative">
        <div className="absolute left-[6%] right-[6%] top-[1.05rem] h-px bg-deep/20" aria-hidden="true" />
        <div className="relative grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4">
          {project.journey.slice(0, 4).map((step, index) => (
            <div key={step.step} className="relative">
              <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/70 text-[0.55rem] font-semibold text-deep shadow-sm backdrop-blur-md">
                {step.step}
              </span>
              <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-plum/70">
                {step.title}
              </p>
              <p className="mt-1 line-clamp-2 text-[0.55rem] leading-relaxed text-plum/45">
                {step.description}
              </p>
              {index < 3 ? (
                <ArrowRight
                  className="absolute right-[-9%] top-3 hidden h-3 w-3 text-deep/25 sm:block"
                  strokeWidth={1.6}
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="glass mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-deep/55" strokeWidth={1.6} />
          <span className="text-[0.55rem] text-plum/55">
            Key states, decisions, and handoffs mapped end to end
          </span>
        </div>
        <span className="rounded-full bg-white/60 px-2 py-1 text-[0.42rem] uppercase tracking-[0.12em] text-deep/45">
          Journey
        </span>
      </div>
    </div>
  )
}

function WireframeArt() {
  return (
    <div className="flex h-full items-center gap-4 sm:gap-6">
      <div className="flex-1 rounded-2xl border border-white/70 bg-white/50 p-3 shadow-[0_24px_50px_-34px_rgba(48,40,58,0.4)] backdrop-blur-md">
        <div className="flex items-center gap-1.5 border-b border-deep/10 pb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
          <span className="ml-2 h-3 w-24 rounded-full bg-deep/[0.07]" />
        </div>
        <div className="mt-3 grid grid-cols-[0.35fr_0.65fr] gap-3">
          <div className="space-y-1.5">
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className={`h-2.5 rounded-full ${
                  row === 0 ? 'w-full bg-deep/20' : 'w-4/5 bg-deep/10'
                }`}
              />
            ))}
            <div className="mt-3 h-5 w-14 rounded-full bg-deep/15" />
          </div>
          <div className="space-y-2">
            <div className="h-16 rounded-xl bg-gradient-to-br from-white/80 to-lavender/40" />
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg bg-deep/[0.06]" />
              <div className="h-10 rounded-lg bg-deep/[0.06]" />
            </div>
          </div>
        </div>
      </div>

      <div className="w-[27%] max-w-[118px] shrink-0 rounded-[1.2rem] border border-white/80 bg-white/60 p-1.5 shadow-[0_24px_44px_-30px_rgba(48,40,58,0.5)] backdrop-blur-md">
        <div className="aspect-[9/16] rounded-[0.85rem] bg-gradient-to-b from-white/85 to-lilac/50 p-2">
          <div className="h-1.5 w-8 rounded-full bg-deep/20" />
          <div className="mt-2 h-12 rounded-lg bg-white/60" />
          <div className="mt-2 space-y-1">
            <div className="h-1 w-full rounded-full bg-deep/15" />
            <div className="h-1 w-4/5 rounded-full bg-deep/10" />
          </div>
          <div className="mt-2 h-4 rounded-full bg-plum/80" />
          <div className="mt-1.5 h-4 rounded-full bg-white/60" />
        </div>
      </div>

      <div className="absolute bottom-1 left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/70 bg-white/65 px-2 py-1 backdrop-blur-md sm:flex">
        <MousePointer2 className="h-2.5 w-2.5 fill-deep/60 text-deep/60" />
        <span className="text-[0.4rem] uppercase tracking-[0.1em] text-deep/45">
          Wireframe direction
        </span>
      </div>
    </div>
  )
}

function ScreensArt() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="grid w-full grid-cols-[1fr_1.15fr_0.6fr] items-end gap-2 sm:gap-3">
        <div className="translate-y-3 rounded-xl border border-white/70 bg-white/45 p-2.5 backdrop-blur-md">
          <div className="h-2 w-2/3 rounded-full bg-deep/20" />
          <div className="mt-2 h-14 rounded-lg bg-gradient-to-br from-white/80 to-lavender/40" />
          <div className="mt-2 space-y-1">
            <div className="h-1 w-full rounded-full bg-deep/15" />
            <div className="h-1 w-3/4 rounded-full bg-deep/10" />
          </div>
          <div className="mt-2 h-4 rounded-full bg-deep/15" />
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/60 p-3 shadow-[0_26px_54px_-34px_rgba(48,40,58,0.5)] backdrop-blur-lg">
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-12 rounded-full bg-deep/20" />
            <span className="h-3 w-3 rounded-full bg-deep/10" />
          </div>
          <div className="mt-2 h-20 rounded-lg bg-gradient-to-br from-white/90 via-lavender/50 to-muted/25" />
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="h-8 rounded-md bg-white/60" />
            <div className="h-8 rounded-md bg-white/40" />
          </div>
          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-4/5 rounded-full bg-deep/15" />
            <div className="h-1 w-full rounded-full bg-deep/10" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="h-4 w-12 rounded-full bg-deep/15" />
            <span className="h-5 w-16 rounded-full bg-plum/85" />
          </div>
        </div>

        <div className="translate-y-6 rounded-xl border border-white/70 bg-white/35 p-2 backdrop-blur-md">
          <div className="h-1.5 w-8 rounded-full bg-deep/15" />
          <div className="mt-2 aspect-square rounded-full bg-gradient-to-br from-white/80 to-lavender/60" />
          <div className="mt-2 h-1 w-full rounded-full bg-deep/10" />
          <div className="mt-1 h-1 w-2/3 rounded-full bg-deep/10" />
        </div>
      </div>

      <div className="glass absolute left-1/2 top-0 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-1.5">
        <span className="h-1 w-1 rounded-full bg-deep/50" />
        <span className="text-[0.42rem] uppercase tracking-[0.12em] text-deep/50">
          Selected screens
        </span>
      </div>
    </div>
  )
}

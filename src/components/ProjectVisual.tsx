import {
  ArrowUpRight,
  Check,
  Heart,
  MapPin,
  QrCode,
  ScanSearch,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import type { Project } from '@/data/projects'

type Props = {
  project: Project
  className?: string
}

export function ProjectVisual({ project, className = '' }: Props) {
  const { theme } = project

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[1.75rem] border border-white/70 ${className}`}
      style={{
        background: `radial-gradient(circle at 76% 14%, rgba(255,255,255,0.92) 0%, ${theme.a} 30%, ${theme.b} 64%, ${theme.c} 100%)`,
      }}
      aria-hidden="true"
    >
      <div className="bg-linegrid absolute inset-0 opacity-30" />
      <div
        className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/60"
        style={{ boxShadow: 'inset 0 0 60px rgba(255,255,255,0.35)' }}
      />
      <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-white/25 blur-2xl" />

      {project.slug === 'assetoptima' ? <AssetOptimaArt /> : null}
      {project.slug === 'findgrid' ? <FindGridArt /> : null}
      {project.slug === 'tiket-kita' ? <TiketArt /> : null}
      {project.slug === 'charmfashion-glow' ? <CharmArt /> : null}

      <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-white/60 bg-white/35 px-2.5 py-1 backdrop-blur-sm">
        <span className="h-1 w-1 rounded-full bg-deep/40" />
        <span className="text-[0.45rem] uppercase tracking-[0.18em] text-deep/50">
          Concept visual
        </span>
      </div>
    </div>
  )
}

function AssetOptimaArt() {
  return (
    <div className="absolute inset-0 p-5 sm:p-7">
      <div className="animate-float-soft absolute right-[5%] top-[8%] hidden sm:block">
        <span className="glass inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.48rem] font-medium text-deep/70">
          <TrendingUp className="h-2.5 w-2.5" strokeWidth={2} />
          Forecast ready
        </span>
      </div>

      <div className="glass absolute inset-x-[7%] bottom-[17%] top-[16%] overflow-hidden rounded-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-plum text-white">
              <span className="font-display text-[0.5rem] font-semibold">A</span>
            </span>
            <div>
              <p className="font-display text-[0.65rem] font-semibold tracking-[-0.01em] text-plum">
                AssetOptima
              </p>
              <p className="text-[0.42rem] uppercase tracking-[0.16em] text-deep/50">
                Asset intelligence
              </p>
            </div>
          </div>
          <span className="rounded-full bg-lilac/70 px-2 py-1 text-[0.4rem] uppercase tracking-[0.12em] text-deep/65">
            Overview
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            { label: 'Assets', icon: QrCode },
            { label: 'Licenses', icon: ShieldCheck },
            { label: 'Usage', icon: TrendingUp },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="rounded-xl border border-white/60 bg-white/40 p-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.4rem] uppercase tracking-[0.1em] text-deep/55">
                    {item.label}
                  </span>
                  <Icon className="h-2.5 w-2.5 text-deep/40" strokeWidth={1.6} />
                </div>
                <div className="mt-2 h-1.5 w-3/4 rounded-full bg-deep/20" />
                <div className="mt-1 h-1 w-1/2 rounded-full bg-deep/10" />
              </div>
            )
          })}
        </div>

        <div className="mt-3 rounded-xl border border-white/60 bg-white/35 p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[0.4rem] uppercase tracking-[0.12em] text-deep/55">
              License outlook
            </span>
            <span className="text-[0.38rem] uppercase tracking-[0.1em] text-deep/35">
              Forecast
            </span>
          </div>
          <svg viewBox="0 0 220 56" className="mt-1.5 h-12 w-full" fill="none">
            <defs>
              <linearGradient id="asset-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#a98acd" stopOpacity="0.35" />
                <stop offset="1" stopColor="#a98acd" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 42 C18 40 24 28 40 30 C58 32 62 18 82 20 C102 22 108 10 128 14 C146 17 154 8 174 10 C192 12 202 6 220 8 L220 56 L0 56 Z"
              fill="url(#asset-area)"
            />
            <path
              d="M0 42 C18 40 24 28 40 30 C58 32 62 18 82 20 C102 22 108 10 128 14 C146 17 154 8 174 10 C192 12 202 6 220 8"
              stroke="#765b99"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="128" cy="14" r="2.2" fill="#30283a" />
            <circle cx="174" cy="10" r="2.2" fill="#ffffff" stroke="#765b99" />
          </svg>
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-plum/90 px-3 py-2 text-white">
          <div>
            <p className="text-[0.4rem] uppercase tracking-[0.12em] text-lavender/60">
              Recommendation
            </p>
            <p className="mt-0.5 text-[0.5rem] font-medium text-white/85">
              Review unused seats before renewal
            </p>
          </div>
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10">
            <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={2} />
          </span>
        </div>
      </div>

      <div className="animate-float-soft absolute bottom-[8%] right-[6%]" style={{ animationDelay: '-3s' }}>
        <span className="glass inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.46rem] font-medium text-deep/65">
          <Check className="h-2.5 w-2.5" strokeWidth={2.4} />
          QR validated
        </span>
      </div>
    </div>
  )
}

function FindGridArt() {
  return (
    <div className="absolute inset-0 p-5 sm:p-6">
      <div className="relative mx-auto mt-2 w-[88%]">
        <div className="glass flex items-center gap-2 rounded-full px-3 py-2">
          <Search className="h-3 w-3 text-deep/50" strokeWidth={1.8} />
          <span className="text-[0.52rem] text-plum/40">
            Search found items on campus
          </span>
          <span className="ml-auto rounded-full bg-deep/85 px-2 py-0.5 text-[0.38rem] uppercase tracking-[0.1em] text-white">
            Search
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { tag: 'Found', label: 'Bottle', tone: 'from-white/80 to-lavender/50' },
            { tag: 'Lost', label: 'Keys', tone: 'from-white/70 to-[#d6d9ee]' },
            { tag: 'Returned', label: 'Card', tone: 'from-white/75 to-[#e3d6ee]' },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`relative overflow-hidden rounded-xl border border-white/65 bg-gradient-to-br ${item.tone} p-2 ${
                index === 1 ? 'ring-2 ring-deep/25' : ''
              }`}
            >
              <div className="relative flex aspect-square items-center justify-center rounded-lg bg-white/35">
                {index === 1 ? (
                  <ScanSearch className="h-5 w-5 text-deep/50" strokeWidth={1.3} />
                ) : index === 0 ? (
                  <span className="h-6 w-3 rounded-b-lg rounded-t-sm border border-deep/25 bg-white/50" />
                ) : (
                  <span className="h-5 w-4 rounded-[3px] border border-deep/25 bg-white/60" />
                )}
                {index === 1 ? (
                  <>
                    <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-deep/45" />
                    <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-deep/45" />
                    <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-deep/45" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-deep/45" />
                  </>
                ) : null}
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[0.42rem] font-medium text-plum/60">
                  {item.label}
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[0.32rem] uppercase tracking-[0.06em] ${
                    item.tag === 'Returned'
                      ? 'bg-deep/10 text-deep/60'
                      : 'bg-white/60 text-deep/60'
                  }`}
                >
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-tint animate-float-soft absolute -right-4 top-[52%] flex items-center gap-2 rounded-xl px-3 py-2" style={{ animationDelay: '-2s' }}>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70">
            <Sparkles className="h-3 w-3 text-deep" strokeWidth={1.7} />
          </span>
          <div>
            <p className="text-[0.4rem] uppercase tracking-[0.1em] text-deep/55">
              Visual match
            </p>
            <p className="text-[0.5rem] font-medium text-plum/75">
              Potential item found
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-white/60 bg-white/35 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3 w-3 text-deep/55" strokeWidth={1.6} />
            <span className="text-[0.45rem] text-plum/55">
              Ownership verification
            </span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-plum/90 px-2 py-1 text-[0.35rem] uppercase tracking-[0.08em] text-white">
            Secure chat
            <ArrowUpRight className="h-2 w-2" />
          </span>
        </div>
      </div>
    </div>
  )
}

function TiketArt() {
  return (
    <div className="absolute inset-0 p-5 sm:p-7">
      <div className="relative flex h-full items-center justify-center">
        <div className="absolute inset-x-[6%] top-[8%] flex items-center justify-between">
          <span className="glass rounded-full px-2.5 py-1 text-[0.42rem] uppercase tracking-[0.14em] text-deep/55">
            User flow
          </span>
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((step) => (
              <span
                key={step}
                className={`h-1 rounded-full ${
                  step === 0 ? 'w-5 bg-deep/60' : 'w-2.5 bg-deep/15'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative w-[82%] max-w-[290px] rotate-[-3deg]">
          <div className="absolute inset-x-4 top-3 h-full rounded-2xl border border-white/50 bg-white/25" />
          <div className="glass relative overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-deep/20 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-plum">
                  <Sparkles className="h-2.5 w-2.5 text-white" strokeWidth={1.8} />
                </span>
                <span className="font-display text-[0.58rem] font-semibold tracking-[-0.01em] text-plum">
                  Tiket Kita
                </span>
              </div>
              <span className="rounded-full bg-white/70 px-2 py-0.5 text-[0.35rem] uppercase tracking-[0.1em] text-deep/55">
                E-ticket
              </span>
            </div>

            <div className="px-4 py-3">
              <p className="text-[0.38rem] uppercase tracking-[0.18em] text-deep/45">
                Your selection
              </p>
              <div className="mt-2 space-y-1.5">
                <div className="h-2 w-3/4 rounded-full bg-deep/25" />
                <div className="h-1.5 w-1/2 rounded-full bg-deep/12" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {['Date', 'Seat', 'Time'].map((label) => (
                  <div
                    key={label}
                    className="rounded-lg border border-white/60 bg-white/40 px-2 py-1.5"
                  >
                    <p className="text-[0.32rem] uppercase tracking-[0.08em] text-deep/40">
                      {label}
                    </p>
                    <div className="mt-1 h-1 w-2/3 rounded-full bg-deep/20" />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-dashed border-deep/20 bg-white/25 px-4 py-2.5">
              <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#e9ddf3]" />
              <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#e9ddf3]" />
              <div className="flex gap-1">
                <span className="h-5 w-5 rounded bg-deep/15" />
                <span className="h-5 w-5 rounded bg-deep/10" />
                <span className="h-5 w-5 rounded bg-deep/8" />
                <span className="h-5 w-5 rounded bg-deep/15" />
              </div>
              <span className="rounded-full bg-plum px-2.5 py-1 text-[0.34rem] font-semibold uppercase tracking-[0.08em] text-white">
                Review
              </span>
            </div>
          </div>
        </div>

        <div className="animate-float-soft absolute bottom-[6%] left-[4%] flex items-center gap-1.5" style={{ animationDelay: '-4s' }}>
          <span className="glass rounded-full px-2.5 py-1.5 text-[0.42rem] uppercase tracking-[0.1em] text-deep/60">
            Wireframe
          </span>
          <span className="glass rounded-full px-2.5 py-1.5 text-[0.42rem] uppercase tracking-[0.1em] text-deep/60">
            Flow
          </span>
        </div>

        <div className="animate-float-soft absolute right-[3%] top-[22%] hidden items-center gap-1 rounded-xl border border-white/70 bg-white/60 px-2.5 py-2 backdrop-blur-md sm:flex" style={{ animationDelay: '-1s' }}>
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-deep/85 text-[0.35rem] text-white">
            1
          </span>
          <span className="text-[0.42rem] text-plum/60">Select</span>
          <span className="text-deep/25">→</span>
          <span className="flex h-4 w-4 items-center justify-center rounded-full border border-deep/20 text-[0.35rem] text-deep/40">
            2
          </span>
          <span className="text-[0.42rem] text-plum/40">Review</span>
        </div>
      </div>
    </div>
  )
}

function CharmArt() {
  return (
    <div className="absolute inset-0 p-5 sm:p-7">
      <div className="relative flex h-full items-center justify-center">
        <div className="grid w-[92%] grid-cols-[1.1fr_0.9fr] items-center gap-3">
          <div className="space-y-2">
            <div className="glass ml-auto max-w-[92%] rounded-2xl rounded-tr-md px-3 py-2">
              <p className="text-[0.4rem] uppercase tracking-[0.12em] text-deep/45">
                Occasion
              </p>
              <p className="mt-1 text-[0.55rem] font-medium text-plum/75">
                An evening celebration
              </p>
            </div>
            <div className="glass mr-auto max-w-[92%] rounded-2xl rounded-tl-md bg-white/55 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-2.5 w-2.5 text-deep/60" strokeWidth={1.8} />
                <p className="text-[0.38rem] uppercase tracking-[0.12em] text-deep/55">
                  Consultation
                </p>
              </div>
              <p className="mt-1 text-[0.52rem] leading-relaxed text-plum/65">
                A soft, polished direction — curated to your preferences.
              </p>
            </div>
            <div className="glass-tint ml-auto max-w-[88%] rounded-2xl rounded-tr-md px-3 py-2">
              <div className="flex items-center gap-1.5">
                <Heart className="h-2.5 w-2.5 text-deep/60" strokeWidth={1.8} />
                <p className="text-[0.38rem] uppercase tracking-[0.12em] text-deep/55">
                  Saved for later
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-white/50" />
            <div className="relative overflow-hidden rounded-[1.4rem] border border-white/70 bg-white/40 p-2 backdrop-blur-md">
              <div className="aspect-[3/4] overflow-hidden rounded-[1rem] bg-[radial-gradient(circle_at_30%_20%,#fdf7fc_0%,#eadcf1_45%,#d7bfe4_100%)]">
                <div className="animate-float-soft flex h-full flex-col items-center justify-center" style={{ animationDelay: '-2s' }}>
                  <div className="relative">
                    <span className="block h-12 w-12 rounded-full bg-gradient-to-br from-white/90 via-[#e7d6f1] to-[#b99bd8] shadow-[inset_-4px_-6px_12px_rgba(118,91,153,0.25),0_12px_20px_-12px_rgba(48,40,58,0.35)]" />
                    <span className="absolute -bottom-1 -right-2 h-5 w-5 rounded-full border border-white/80 bg-[#f2d8e6]" />
                    <span className="absolute -left-2 top-1 h-3 w-3 rounded-full border border-white/80 bg-white/70" />
                  </div>
                  <p className="mt-4 font-display text-[0.5rem] uppercase tracking-[0.16em] text-deep/50">
                    For you
                  </p>
                  <div className="mt-1.5 h-1 w-12 rounded-full bg-deep/20" />
                  <div className="mt-1 h-1 w-8 rounded-full bg-deep/10" />
                </div>
              </div>
              <div className="flex items-center justify-between px-1 pb-1 pt-2">
                <span className="text-[0.4rem] uppercase tracking-[0.1em] text-deep/45">
                  Edit preferences
                </span>
                <span className="grid h-4 w-4 place-items-center rounded-full bg-plum text-white">
                  <Check className="h-2 w-2" strokeWidth={3} />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-float-soft absolute left-[4%] top-[10%] flex items-center gap-1 rounded-full border border-white/65 bg-white/45 px-2 py-1 backdrop-blur-md" style={{ animationDelay: '-3.5s' }}>
          <MapPin className="h-2 w-2 text-deep/50" strokeWidth={1.8} />
          <span className="text-[0.38rem] uppercase tracking-[0.1em] text-deep/50">
            Personal by design
          </span>
        </div>

        <div className="absolute bottom-3 right-[6%] flex gap-1">
          {['#cbb2e1', '#e9d3e3', '#d6c3ed'].map((color) => (
            <span
              key={color}
              className="h-3 w-3 rounded-full border border-white/70"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

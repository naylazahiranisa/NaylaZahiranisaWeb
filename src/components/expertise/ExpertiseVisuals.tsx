import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Circle,
  MousePointer2,
  Play,
} from 'lucide-react'
import { usePrefersReducedMotion } from '@/lib/hooks'
import { ToolGlyph } from '@/components/ToolGlyph'

const float = (delay: number, reduced: boolean) =>
  reduced
    ? {}
    : {
        animate: { y: [0, -9, 0] },
        transition: {
          duration: 7,
          ease: 'easeInOut' as const,
          repeat: Infinity,
          delay,
        },
      }

export function NetworkVisual() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/70 bg-[radial-gradient(circle_at_72%_18%,#fbf8ff_0%,#eee6f9_38%,#e2d4f3_72%,#d5c1ec_100%)] p-5 shadow-[0_40px_80px_-50px_rgba(48,40,58,0.4)] sm:p-7">
      <div className="bg-dotgrid absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/60"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[0.5rem] uppercase tracking-[0.24em] text-deep/55">
            Collaboration map
          </p>
          <p className="mt-1 font-display text-[0.78rem] font-medium text-plum/80">
            One plan, shared context
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/45 px-2.5 py-1 text-[0.48rem] uppercase tracking-[0.16em] text-deep/70 backdrop-blur-sm">
          <span className="h-1 w-1 rounded-full bg-deep/60" />
          Aligned
        </span>
      </div>

      <svg
        className="absolute inset-x-0 top-[22%] h-[62%] w-full"
        viewBox="0 0 400 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M78 62 C 130 62, 138 120, 200 120"
          stroke="rgba(118,91,153,0.28)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M322 58 C 268 58, 268 120, 200 120"
          stroke="rgba(118,91,153,0.28)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M84 186 C 138 186, 142 128, 200 128"
          stroke="rgba(118,91,153,0.22)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M318 184 C 264 184, 256 130, 200 128"
          stroke="rgba(118,91,153,0.22)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="78" cy="62" r="4" fill="#765b99" fillOpacity="0.55" />
        <circle cx="322" cy="58" r="4" fill="#a98acd" fillOpacity="0.8" />
        <circle cx="84" cy="186" r="3.5" fill="#a98acd" fillOpacity="0.7" />
        <circle cx="318" cy="184" r="3.5" fill="#765b99" fillOpacity="0.5" />
      </svg>

      {[
        { label: 'Discover', className: 'left-[4%] top-[18%]', delay: 0 },
        { label: 'Define', className: 'right-[4%] top-[16%]', delay: 1.2 },
        { label: 'Coordinate', className: 'left-[6%] bottom-[16%]', delay: 2.1 },
        { label: 'Deliver', className: 'right-[6%] bottom-[15%]', delay: 0.7 },
      ].map((node) => (
        <motion.div
          key={node.label}
          className={`absolute ${node.className}`}
          {...float(node.delay, reduced)}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/60 px-3 py-1.5 text-[0.56rem] font-medium uppercase tracking-[0.12em] text-plum/70 shadow-[0_10px_24px_-18px_rgba(48,40,58,0.45)] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-deep/55" />
            {node.label}
          </span>
        </motion.div>
      ))}

      <motion.div
        className="absolute left-1/2 top-1/2 w-[54%] max-w-[220px] -translate-x-1/2 -translate-y-1/2"
        {...float(0.4, reduced)}
      >
        <div className="glass rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-[0.5rem] uppercase tracking-[0.2em] text-deep/60">
              Workflow
            </span>
            <span className="flex gap-1">
              <span className="h-1 w-1 rounded-full bg-deep/25" />
              <span className="h-1 w-1 rounded-full bg-deep/25" />
              <span className="h-1 w-1 rounded-full bg-deep/25" />
            </span>
          </div>
          <p className="mt-2 font-display text-[0.82rem] font-medium leading-snug text-plum">
            From idea to delivery
          </p>
          <div className="mt-3 space-y-2">
            {[
              { label: 'Research & context', done: true },
              { label: 'Requirements', done: true },
              { label: 'Team handoff', done: false },
            ].map((task) => (
              <div
                key={task.label}
                className="flex items-center gap-2 text-[0.58rem] text-plum/65"
              >
                <span
                  className={`grid h-3.5 w-3.5 place-items-center rounded-full ${
                    task.done
                      ? 'bg-deep/85 text-white'
                      : 'border border-deep/25 text-transparent'
                  }`}
                >
                  <Check className="h-2 w-2" strokeWidth={3} />
                </span>
                {task.label}
              </div>
            ))}
          </div>
          <div className="mt-3.5 flex items-center gap-2">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-deep/10">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-deep/60 to-muted" />
            </div>
            <ArrowUpRight className="h-3 w-3 text-deep/60" strokeWidth={2} />
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-4 left-5 flex items-center gap-1.5 text-[0.46rem] uppercase tracking-[0.18em] text-deep/45">
        <span className="h-1 w-1 rounded-full bg-deep/40" />
        Shared understanding
      </div>
    </div>
  )
}

export function InterfaceVisual() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/70 bg-[radial-gradient(circle_at_26%_20%,#ffffff_0%,#f4edfb_34%,#eaddf7_66%,#dcc9ef_100%)] p-5 shadow-[0_40px_80px_-50px_rgba(48,40,58,0.4)] sm:p-7">
      <div className="bg-linegrid absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/40 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[0.5rem] uppercase tracking-[0.24em] text-deep/55">
            Interface study
          </p>
          <p className="mt-1 font-display text-[0.78rem] font-medium text-plum/80">
            Clarity, layer by layer
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {['Research', 'Flow', 'UI'].map((tag, index) => (
            <span
              key={tag}
              className={`rounded-full border border-white/70 px-2 py-1 text-[0.45rem] uppercase tracking-[0.12em] backdrop-blur-sm ${
                index === 2
                  ? 'bg-deep/85 text-white'
                  : 'bg-white/45 text-deep/65'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 top-[20%]"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="absolute left-[6%] top-[20%] w-[55%] rounded-2xl border border-white/70 bg-white/40 p-3 shadow-[0_24px_50px_-30px_rgba(48,40,58,0.35)] backdrop-blur-md"
          animate={reduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transform: 'rotate(-5deg)' }}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
          </div>
          <div className="mt-3 grid grid-cols-[1.1fr_0.9fr] gap-2.5">
            <div className="space-y-1.5">
              <div className="h-2 w-3/4 rounded-full bg-deep/15" />
              <div className="h-1.5 w-full rounded-full bg-deep/10" />
              <div className="h-1.5 w-5/6 rounded-full bg-deep/10" />
              <div className="mt-2 h-6 w-16 rounded-full bg-deep/20" />
            </div>
            <div className="aspect-square rounded-xl bg-gradient-to-br from-lavender/70 to-muted/30" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-7 rounded-lg bg-deep/[0.06]" />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="absolute right-[7%] top-[10%] w-[25%] max-w-[128px] rounded-[1.2rem] border border-white/80 bg-white/60 p-1.5 shadow-[0_28px_60px_-30px_rgba(48,40,58,0.45)] backdrop-blur-lg"
          animate={reduced ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          style={{ transform: 'rotate(4deg)' }}
        >
          <div className="relative aspect-[9/17] overflow-hidden rounded-[0.9rem] bg-gradient-to-b from-[#f8f3ff] to-[#e3d3f4] p-2">
            <div className="flex items-center justify-between">
              <span className="h-1 w-4 rounded-full bg-deep/25" />
              <span className="h-2 w-2 rounded-full bg-deep/20" />
            </div>
            <div className="mt-2 h-[34%] rounded-lg bg-gradient-to-br from-white/90 via-lavender/60 to-muted/40" />
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-4/5 rounded-full bg-deep/20" />
              <div className="h-1 w-full rounded-full bg-deep/10" />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1">
              <div className="aspect-square rounded-md bg-white/55" />
              <div className="aspect-square rounded-md bg-white/35" />
            </div>
            <div className="absolute inset-x-2 bottom-2 rounded-full bg-plum py-1.5 text-center text-[0.35rem] font-semibold uppercase tracking-[0.08em] text-white">
              Continue
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass absolute bottom-[8%] left-[26%] w-[48%] rounded-2xl p-3.5"
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          style={{ transform: 'rotate(2deg)' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-white via-lilac to-lavender shadow-inner" />
            <div className="flex-1 space-y-1.5">
              <div className="h-1.5 w-2/3 rounded-full bg-deep/20" />
              <div className="h-1 w-full rounded-full bg-deep/10" />
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-lavender" />
              <span className="h-1.5 w-1.5 rounded-full bg-muted/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-deep/20" />
            </div>
            <span className="rounded-full bg-deep/85 px-2.5 py-1 text-[0.42rem] font-semibold uppercase tracking-[0.1em] text-white">
              Prototype
            </span>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-[4%] right-[26%] flex items-center gap-1 rounded-full border border-white/80 bg-white/70 px-2 py-1 shadow-sm backdrop-blur-md"
          animate={reduced ? undefined : { x: [0, 5, 0], y: [0, -3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MousePointer2 className="h-2.5 w-2.5 fill-deep text-deep" strokeWidth={1.5} />
          <span className="pr-1 text-[0.42rem] font-medium text-deep/70">
            Figma
          </span>
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-5 flex items-center gap-1.5 text-[0.46rem] uppercase tracking-[0.18em] text-deep/45">
        <span className="h-1 w-1 rounded-full bg-deep/40" />
        Human-centered by default
      </div>
    </div>
  )
}

export function CodeVisual() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/70 bg-[radial-gradient(circle_at_74%_16%,#f8f3ff_0%,#eee5f9_34%,#e2d3f2_68%,#d4c0eb_100%)] p-5 shadow-[0_40px_80px_-50px_rgba(48,40,58,0.4)] sm:p-7">
      <div className="bg-dotgrid absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="absolute -right-14 top-[12%] h-52 w-52 rounded-full border border-white/70"
        aria-hidden="true"
      />
      <div
        className="absolute -right-4 top-[26%] h-32 w-32 rotate-12 rounded-[2rem] border border-deep/15"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[0.5rem] uppercase tracking-[0.24em] text-deep/55">
            Build study
          </p>
          <p className="mt-1 font-display text-[0.78rem] font-medium text-plum/80">
            Thoughtful implementation
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/45 px-2.5 py-1 text-[0.48rem] uppercase tracking-[0.16em] text-deep/70 backdrop-blur-sm">
          <span className="h-1 w-1 rounded-full bg-deep/60" />
          Frontend
        </span>
      </div>

      <motion.div
        className="absolute left-[6%] right-[10%] top-[24%] overflow-hidden rounded-2xl border border-white/10 bg-[#2f2739] shadow-[0_40px_70px_-30px_rgba(48,40,58,0.65)]"
        animate={reduced ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: 'rotate(-2.5deg)' }}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            </span>
            <span className="text-[0.5rem] tracking-[0.08em] text-white/40">
              product.ts
            </span>
          </div>
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[0.4rem] uppercase tracking-[0.14em] text-lavender/60">
            TypeScript
          </span>
        </div>

        <div className="px-4 py-3 font-mono text-[0.56rem] leading-[1.85] text-[#ded3ee] sm:text-[0.62rem]">
          <div className="flex gap-3">
            <span className="select-none text-white/20">1</span>
            <span>
              <span className="text-[#d8c7f0]">const</span>{' '}
              <span className="text-[#f3eefb]">idea</span>{' '}
              <span className="text-white/40">=</span> {'{'}
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">2</span>
            <span className="pl-3">
              <span className="text-[#bfa8de]">user</span>
              <span className="text-white/40">:</span>{' '}
              <span className="text-[#c9dfd2]">&quot;centered&quot;</span>
              <span className="text-white/40">,</span>
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">3</span>
            <span className="pl-3">
              <span className="text-[#bfa8de]">system</span>
              <span className="text-white/40">:</span>{' '}
              <span className="text-[#c9dfd2]">&quot;clear&quot;</span>
              <span className="text-white/40">,</span>
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">4</span>
            <span>{'}'}</span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">5</span>
            <span>
              <span className="text-[#d8c7f0]">function</span>{' '}
              <span className="text-[#e6d8f7]">build</span>
              <span className="text-white/40">(</span>
              <span className="text-[#f3eefb]">concept</span>
              <span className="text-white/40">)</span> {'{'}
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">6</span>
            <span className="pl-3">
              <span className="text-[#d8c7f0]">return</span>{' '}
              <span className="text-[#f3eefb]">concept</span>
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">7</span>
            <span className="pl-6">
              <span className="text-white/40">.</span>
              <span className="text-[#e6d8f7]">map</span>
              <span className="text-white/40">(</span>
              <span className="text-[#bfa8de]">understand</span>
              <span className="text-white/40">)</span>
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">8</span>
            <span className="pl-6">
              <span className="text-white/40">.</span>
              <span className="text-[#e6d8f7]">map</span>
              <span className="text-white/40">(</span>
              <span className="text-[#bfa8de]">design</span>
              <span className="text-white/40">)</span>
              <span className="text-white/40">;</span>
            </span>
          </div>
          <div className="flex gap-3">
            <span className="select-none text-white/20">9</span>
            <span>{'}'}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-[5%] top-[17%] grid h-11 w-11 place-items-center rounded-full border border-white/80 bg-white/50 text-deep shadow-[0_14px_30px_-18px_rgba(48,40,58,0.4)] backdrop-blur-md"
        {...float(0.8, reduced)}
      >
        <Play className="h-3.5 w-3.5 fill-deep/70" strokeWidth={1.4} />
      </motion.div>

      <motion.div
        className="absolute bottom-[7%] left-[7%] flex items-center gap-2"
        {...float(1.6, reduced)}
      >
        <span className="glass flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.48rem] font-medium uppercase tracking-[0.1em] text-deep/75">
          <Circle className="h-1.5 w-1.5 fill-deep/60 text-transparent" />
          iterate
        </span>
        {['HTML', 'CSS', 'JS'].map((tool) => (
          <span
            key={tool}
            className="glass flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.48rem] font-medium uppercase tracking-[0.1em] text-deep/70"
          >
            <ToolGlyph name={tool} className="h-2.5 w-2.5" />
            {tool}
          </span>
        ))}
      </motion.div>

      <div className="absolute bottom-4 right-5 flex items-center gap-1.5 text-[0.46rem] uppercase tracking-[0.18em] text-deep/45">
        <span className="h-1 w-1 rounded-full bg-deep/40" />
        Logic meets craft
      </div>
    </div>
  )
}

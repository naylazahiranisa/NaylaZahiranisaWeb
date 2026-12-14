import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionIntroProps = {
  number: string
  label: string
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
  className?: string
  titleClassName?: string
}

export function SectionIntro({
  number,
  label,
  title,
  description,
  aside,
  className = '',
  titleClassName = '',
}: SectionIntroProps) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-deep/10 pt-5">
          <div className="flex items-center gap-4">
            <span className="font-display text-[0.62rem] tracking-[0.2em] text-deep/50">
              ({number})
            </span>
            <span className="eyebrow eyebrow-plain">{label}</span>
          </div>
          {aside ? (
            <div className="max-w-sm text-[0.72rem] leading-relaxed text-plum/50">
              {aside}
            </div>
          ) : null}
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <h2
          className={`mt-8 max-w-[19ch] font-display text-[clamp(2.4rem,5vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.045em] text-plum ${titleClassName}`}
        >
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.1}>
          <div className="mt-7 max-w-2xl text-[0.95rem] leading-[1.75] text-plum/62 sm:text-base">
            {description}
          </div>
        </Reveal>
      ) : null}
    </div>
  )
}

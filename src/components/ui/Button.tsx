import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

export type ButtonVariant = 'primary' | 'secondary' | 'light' | 'ghost'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.8125rem] font-semibold tracking-[0.01em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-plum text-white shadow-[0_18px_40px_-18px_rgba(48,40,58,0.6)] hover:bg-deep hover:shadow-[0_24px_50px_-18px_rgba(118,91,153,0.55)]',
  secondary:
    'border border-deep/15 bg-white/55 text-plum backdrop-blur-md hover:border-deep/35 hover:bg-white/85',
  light:
    'bg-white text-plum shadow-[0_16px_34px_-20px_rgba(48,40,58,0.4)] hover:bg-lilac',
  ghost:
    'border border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10',
}

export function buttonClass(variant: ButtonVariant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`.trim()
}

type ButtonInnerProps = {
  children: ReactNode
  icon?: ReactNode
  showArrow?: boolean
}

export function ButtonInner({
  children,
  icon,
  showArrow = true,
}: ButtonInnerProps) {
  return (
    <>
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          strokeWidth={1.8}
        />
      ) : null}
    </>
  )
}

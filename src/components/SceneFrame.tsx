import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useInView, usePrefersReducedMotion, useWebGLSupport } from '@/lib/hooks'

const GlassUniverse = lazy(() => import('@/three/GlassUniverse'))

type SceneFrameProps = {
  variant?: 'hero' | 'contact'
  className?: string
  label: string
}

export function GlassFallback({ subtle = false }: { subtle?: boolean }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/45 blur-3xl" />

      <div className="relative aspect-square w-[min(82%,520px)]">
        <div className="absolute inset-[6%] rounded-full border border-deep/10" />
        <div className="animate-spin-slow absolute inset-[6%] rounded-full border border-transparent border-t-deep/25" />

        <div
          className="absolute inset-[26%] rounded-full border border-white/70"
          style={{
            background:
              'radial-gradient(circle at 32% 24%, rgba(255,255,255,0.96) 0%, rgba(250,247,255,0.82) 22%, rgba(234,227,244,0.66) 48%, rgba(216,199,240,0.5) 72%, rgba(169,138,205,0.38) 100%)',
            boxShadow:
              'inset -18px -24px 46px rgba(118,91,153,0.22), inset 14px 16px 30px rgba(255,255,255,0.85), 0 40px 70px -38px rgba(48,40,58,0.45)',
            backdropFilter: 'blur(2px)',
          }}
        />

        <div className="absolute left-[40%] top-[40%] h-[16%] w-[16%] rounded-full bg-gradient-to-br from-white via-[#e3d6f4] to-[#a98acd] shadow-[inset_-4px_-6px_12px_rgba(118,91,153,0.45),0_10px_20px_-8px_rgba(48,40,58,0.4)]" />

        <div
          className="absolute left-[2%] top-[40%] h-[58%] w-[96%] -rotate-[18deg] rounded-[50%] border border-deep/25"
          style={{
            transform: 'rotate(-18deg) scaleY(0.42)',
            boxShadow: '0 0 24px rgba(169,138,205,0.18)',
          }}
        />
        <div
          className="absolute left-[12%] top-[46%] h-[52%] w-[76%] rounded-[50%] border border-deep/15"
          style={{ transform: 'rotate(24deg) scaleY(0.3)' }}
        />

        <div className="absolute right-[6%] top-[16%] h-4 w-4 rounded-full border border-white/80 bg-white/60 backdrop-blur-md" />
        <div className="absolute bottom-[20%] left-[10%] h-2.5 w-2.5 rounded-full bg-deep/50" />
        <div className="absolute right-[22%] bottom-[12%] h-6 w-6 rounded-full border border-white/70 bg-lavender/50 backdrop-blur-md" />
        <div className="absolute left-[16%] top-[10%] h-9 w-9 rounded-full border border-white/60 bg-white/30 backdrop-blur-md" />

        {!subtle ? (
          <div className="absolute -bottom-[2%] left-1/2 h-10 w-[52%] -translate-x-1/2 rounded-[50%] bg-deep/10 blur-2xl" />
        ) : null}
      </div>
    </div>
  )
}

type BoundaryProps = { children: ReactNode; fallback: ReactNode }

class SceneErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    // The fallback composition keeps the layout intact if WebGL fails at runtime.
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

export function SceneFrame({ variant = 'hero', className = '', label }: SceneFrameProps) {
  const supported = useWebGLSupport()
  const reduced = usePrefersReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '300px' })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (inView) setMounted(true)
  }, [inView])

  return (
    <div ref={ref} className={`relative ${className}`} role="img" aria-label={label}>
      {supported ? (
        <>
          {mounted ? (
            <SceneErrorBoundary fallback={<GlassFallback />}>
              <Suspense fallback={<GlassFallback />}>
                <GlassUniverse active={inView} reduced={reduced} variant={variant} />
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <GlassFallback />
          )}
        </>
      ) : (
        <GlassFallback />
      )}
    </div>
  )
}

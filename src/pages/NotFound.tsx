import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteFooter } from '@/components/SiteFooter'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Nayla Zahiranisa'
  }, [])

  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center"
      >
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/30 blur-[110px]" />
          <div className="bg-linegrid absolute inset-0 opacity-40" />
        </div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-plum">
          This page drifted away.
        </h1>
        <p className="mt-5 max-w-md text-[0.9rem] leading-relaxed text-plum/55">
          The link may be outdated, or the page is still being designed.
          Let&rsquo;s return to familiar ground.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-3 text-[0.78rem] font-semibold text-white transition-colors hover:bg-deep"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            Back to home
          </Link>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-deep/15 bg-white/50 px-5 py-3 text-[0.78rem] font-semibold text-plum transition-colors hover:bg-white"
          >
            View projects
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

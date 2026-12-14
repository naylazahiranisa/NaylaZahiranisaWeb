import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navItems, profile } from '@/data/site'
import { useSmoothScroll } from '@/lib/scroll'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from '@/components/BrandIcons'

const footerNav = navItems.filter((item) => item.id !== 'home')

export function SiteFooter() {
  const location = useLocation()
  const navigate = useNavigate()
  const { scrollToId, scrollToTop } = useSmoothScroll()
  const isHome = location.pathname === '/'
  const year = new Date().getFullYear()

  const goTo = (id: string) => {
    if (isHome) {
      scrollToId(id)
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <footer className="relative pb-6 pt-10 sm:pb-8 sm:pt-14">
      <div className="container-editorial">
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#332a3f_0%,#2b2434_58%,#3a2f49_100%)] px-6 pb-6 pt-9 text-white sm:rounded-[2.5rem] sm:px-10 sm:pt-11">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-lavender/15 blur-[90px]" />
            <div className="absolute -bottom-24 left-[20%] h-64 w-64 rounded-full bg-muted/10 blur-[80px]" />
            <div className="absolute right-8 top-8 h-40 w-40 rounded-full border border-white/[0.06]" />
            <div className="absolute right-[14%] top-[22%] h-56 w-56 rounded-full border border-white/[0.04]" />
          </div>

          <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-8 border-b border-white/10 pb-8">
              <div>
                <Link
                  to="/"
                  className="font-display text-[1.6rem] font-medium tracking-[-0.04em] text-white"
                  aria-label="Nayla Zahiranisa — home"
                >
                  NAYLA
                  <sup className="ml-0.5 align-super text-[0.42em] font-normal tracking-normal text-lavender/70">
                    ®
                  </sup>
                </Link>
                <p className="mt-2 max-w-[19rem] text-[0.78rem] leading-relaxed text-white/45">
                  Where ideas become digital experiences. Product thinking,
                  design, and technology — in one practice.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[0.52rem] uppercase tracking-[0.18em] text-lavender/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-lavender/50" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-lavender" />
                  </span>
                  Open to opportunities
                </span>
              </div>

              <button
                type="button"
                onClick={() => scrollToTop()}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/65 transition-colors hover:border-white/35 hover:text-white"
              >
                Back to top
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </button>
            </div>

            <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
              <div>
                <p className="text-[0.52rem] font-semibold uppercase tracking-[0.22em] text-white/30">
                  Navigate
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-y-2.5">
                  {footerNav.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => goTo(item.id)}
                        className="text-left text-[0.8rem] text-white/60 transition-colors hover:text-white"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[0.52rem] font-semibold uppercase tracking-[0.22em] text-white/30">
                  Elsewhere
                </p>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-[0.8rem] text-white/60 transition-colors hover:text-white"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      LinkedIn
                      <ArrowUpRight
                        className="h-3 w-3 text-white/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                  </li>
                  <li
                    className="inline-flex items-center gap-2 text-[0.8rem] text-white/30"
                    aria-disabled="true"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                    <span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[0.4rem] uppercase tracking-[0.12em]">
                      Soon
                    </span>
                  </li>
                  <li
                    className="inline-flex items-center gap-2 text-[0.8rem] text-white/30"
                    aria-disabled="true"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    Instagram
                    <span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[0.4rem] uppercase tracking-[0.12em]">
                      Soon
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[0.52rem] font-semibold uppercase tracking-[0.22em] text-white/30">
                  Say hello
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="group mt-4 inline-flex items-start gap-2 text-[0.8rem] leading-relaxed text-white/60 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  <span className="break-all">{profile.email}</span>
                </a>
                <p className="mt-2 text-[0.7rem] text-white/35">
                  Bogor, Indonesia
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.62rem] tracking-[0.02em] text-white/35">
                Designed &amp; Developed by{' '}
                <span className="text-lavender/70">Nayla Zahiranisa</span>.
              </p>
              <p className="text-[0.58rem] uppercase tracking-[0.16em] text-white/25">
                © {year} — Soft Lavender Dimension
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 right-3 select-none font-display text-[clamp(3.5rem,10vw,9rem)] font-light leading-none tracking-[-0.08em] text-white/[0.035]"
          >
            NAYLA
          </span>
        </div>
      </div>
    </footer>
  )
}

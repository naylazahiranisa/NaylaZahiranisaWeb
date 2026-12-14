import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react'
import { profile } from '@/data/site'
import { SceneFrame } from '@/components/SceneFrame'
import { Reveal } from '@/components/ui/Reveal'
import { Magnetic } from '@/components/ui/Magnetic'
import { ButtonInner, buttonClass } from '@/components/ui/Button'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from '@/components/BrandIcons'

type FormState = {
  name: string
  email: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

const initialForm: FormState = { name: '', email: '', message: '' }

function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const update =
    (key: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }))
      if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
    }

  const validate = () => {
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Please share your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please use a valid email address.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'A little more detail would help — at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name.trim()}`,
    )
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    )

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  if (sent) {
    return (
      <div className="glass-tint flex min-h-[26rem] flex-col justify-between rounded-[2rem] p-6 sm:p-8">
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-plum text-white">
            <Check className="h-5 w-5" strokeWidth={2} />
          </span>
          <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.03em] text-plum">
            Your message is ready to send.
          </h3>
          <p className="mt-3 max-w-sm text-[0.85rem] leading-relaxed text-plum/55">
            Your email client should open with the message prepared. If it
            doesn&rsquo;t, you can email me directly — I&rsquo;d still love to
            hear from you.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex items-center gap-2 text-[0.82rem] font-medium text-deep"
          >
            <Mail className="h-4 w-4" strokeWidth={1.7} />
            {profile.email}
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSent(false)
              setForm(initialForm)
            }}
            className="rounded-full border border-deep/15 bg-white/50 px-4 py-2.5 text-[0.72rem] font-semibold text-plum transition-colors hover:bg-white"
          >
            Write another message
          </button>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 text-[0.7rem] font-medium text-deep/70 hover:text-deep"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" strokeWidth={2} />
            ) : (
              <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
            )}
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="glass-tint rounded-[2rem] p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-deep/60">
            Contact form
          </p>
          <h3 className="mt-2 font-display text-[1.5rem] font-medium tracking-[-0.03em] text-plum">
            Send a note
          </h3>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/50 text-deep/70">
          <Send className="h-3.5 w-3.5" strokeWidth={1.7} />
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-deep/60"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update('name')}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="field"
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-[0.65rem] text-[#8a5a6a]"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-deep/60"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="field"
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-[0.65rem] text-[#8a5a6a]"
            >
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="contact-message"
            className="block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-deep/60"
          >
            Message
          </label>
          <span className="text-[0.55rem] tabular-nums text-plum/35">
            {form.message.length}/1200
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={1200}
          value={form.message}
          onChange={update('message')}
          placeholder="Tell me a little about what you're working on…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="field resize-none"
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 text-[0.65rem] text-[#8a5a6a]"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Magnetic strength={0.12}>
          <button type="submit" className={buttonClass('primary')}>
            <ButtonInner icon={<Send className="h-3.5 w-3.5" />} showArrow={false}>
              Send Message
            </ButtonInner>
          </button>
        </Magnetic>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium text-deep/60 transition-colors hover:text-deep"
        >
          {copied ? (
            <Check className="h-3 w-3" strokeWidth={2} />
          ) : (
            <Copy className="h-3 w-3" strokeWidth={1.7} />
          )}
          {copied ? 'Email copied' : 'Copy email'}
        </button>
      </div>

      <p className="mt-4 text-[0.62rem] leading-relaxed text-plum/35">
        This form opens your email client with the message prepared. Nothing is
        stored or sent to a third party.
      </p>
    </form>
  )
}

const contactRows = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(165deg,#f4eefb_0%,#ece2f6_42%,#f8f4fc_100%)]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-linegrid absolute inset-0 opacity-30" />
        <div className="absolute left-[-10%] top-[4%] h-[38vw] w-[38vw] rounded-full bg-white/55 blur-[110px]" />
        <div className="absolute bottom-[-14%] right-[-6%] h-[40vw] w-[40vw] rounded-full bg-lavender/35 blur-[120px]" />
      </div>

      <div className="container-editorial relative pb-8 pt-24 sm:pt-28">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-deep/10 pt-5">
            <div className="flex items-center gap-4">
              <span className="font-display text-[0.62rem] tracking-[0.2em] text-deep/50">
                (07)
              </span>
              <span className="eyebrow eyebrow-plain">Contact</span>
            </div>
            <span className="text-[0.55rem] uppercase tracking-[0.2em] text-deep/45">
              Open to opportunities & collaborations
            </span>
          </div>
        </Reveal>

        <div className="relative mt-8">
          <div className="pointer-events-none absolute right-[-6%] top-[-22%] hidden h-[30rem] w-[34rem] opacity-90 lg:block">
            <SceneFrame
              variant="contact"
              label="A slowly rotating translucent lavender glass sculpture with chrome rings."
              className="h-full w-full"
            />
          </div>

          <div className="relative z-10 max-w-[58rem]">
            <Reveal>
              <h2 className="font-display text-[clamp(2.5rem,6.2vw,5.8rem)] font-medium uppercase leading-[0.95] tracking-[-0.05em] text-plum">
                Let&rsquo;s turn ideas
                <br />
                into something
                <br />
                <span className="text-gradient inline-block">meaningful.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-7 max-w-[30rem] text-[0.95rem] leading-[1.75] text-plum/60 sm:text-base">
                I&rsquo;m always open to new opportunities, collaborations, and
                conversations about digital products, design, and technology.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative z-10 mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-deep/55">
                Direct lines
              </p>
              <div className="mt-4 divide-y divide-deep/10 border-y border-deep/10">
                {contactRows.map((row) => {
                  const Icon = row.icon
                  return (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? '_blank' : undefined}
                      rel={row.external ? 'noreferrer' : undefined}
                      className="group flex items-center gap-4 py-4 transition-colors hover:text-deep"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/80 bg-white/50 text-deep/70 transition-colors group-hover:bg-white group-hover:text-deep">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/45">
                          {row.label}
                        </p>
                        <p className="mt-0.5 truncate text-[0.86rem] font-medium text-plum/80">
                          {row.value}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-deep/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-deep"
                        strokeWidth={1.7}
                      />
                    </a>
                  )
                })}

                <div className="flex items-center gap-4 py-4" aria-disabled="true">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-deep/10 bg-white/30 text-deep/35">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/35">
                      GitHub
                    </p>
                    <p className="mt-0.5 text-[0.8rem] text-plum/40">
                      Placeholder — to be confirmed
                    </p>
                  </div>
                  <span className="rounded-full border border-deep/10 px-2.5 py-1 text-[0.45rem] uppercase tracking-[0.14em] text-deep/35">
                    Soon
                  </span>
                </div>

                <div className="flex items-center gap-4 py-4" aria-disabled="true">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-deep/10 bg-white/30 text-deep/35">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-deep/35">
                      Instagram
                    </p>
                    <p className="mt-0.5 text-[0.8rem] text-plum/40">
                      Placeholder — to be confirmed
                    </p>
                  </div>
                  <span className="rounded-full border border-deep/10 px-2.5 py-1 text-[0.45rem] uppercase tracking-[0.14em] text-deep/35">
                    Soon
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/60 bg-white/30 p-4">
                <span className="relative mt-1 flex h-2 w-2 shrink-0">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-deep/25" />
                  <span className="relative h-2 w-2 rounded-full bg-deep/70" />
                </span>
                <p className="text-[0.72rem] leading-relaxed text-plum/50">
                  Based in Bogor, Indonesia — open to remote collaborations and
                  conversations across time zones.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

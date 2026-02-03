import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { TiltCard } from './components/TiltCard'
import { portfolio } from './content/portfolio'
import { useLenisSmoothScroll } from './lib/useLenis'

const easeOut = [0.16, 1, 0.3, 1] as const

function Anchor({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith('#') ? undefined : '_blank'}
      rel={href.startsWith('#') ? undefined : 'noreferrer'}
      className="text-white/68 hover:text-white transition"
    >
      {children}
    </a>
  )
}

export default function App() {
  useLenisSmoothScroll()
  const reduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [projectFilter, setProjectFilter] = useState<'all' | 'full‑stack' | 'frontend' | 'backend' | 'data-ai' | 'product'>('all')

  const reveal = useMemo(
    () => ({
      hidden: { opacity: 0, y: reduceMotion ? 0 : 14, filter: 'blur(6px)' },
      show: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.75, ease: easeOut },
      },
    }),
    [reduceMotion],
  )

  const projectFilters = [
    { id: 'all', label: 'All' },
    { id: 'full‑stack', label: 'Full‑stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'data-ai', label: 'Data / AI' },
    { id: 'product', label: 'Product' },
  ] as const

  const filteredProjects = useMemo(
    () =>
      projectFilter === 'all'
        ? portfolio.projects
        : portfolio.projects.filter((p) => p.category === projectFilter),
    [projectFilter],
  )

  return (
    <div className="min-h-dvh bg-ink-950 text-white relative overflow-hidden">
      {/* Background: calmer + more premium */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-radial-soft opacity-100" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-[-220px] h-[640px] w-[640px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(222,180,103,0.55), transparent 58%), radial-gradient(circle at 70% 55%, rgba(24,200,180,0.25), transparent 60%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-380px] right-[-360px] h-[860px] w-[860px] rounded-full blur-3xl opacity-18"
        style={{
          background:
            'radial-gradient(circle at 40% 45%, rgba(24,200,180,0.30), transparent 58%), radial-gradient(circle at 70% 30%, rgba(222,180,103,0.26), transparent 60%)',
        }}
      />

      {/* Premium layout: left rail (desktop) + content */}
      <div className="container-pad grid md:grid-cols-[420px_1fr] gap-10 pt-8 md:pt-12">
        {/* Rail */}
        <aside className="hidden md:block sticky top-6 self-start">
          <div className="glass rounded-xl2 p-5">
            <div className="flex flex-col items-center text-center">
              <div className="h-96 w-96 max-w-full rounded-2xl glass grid place-items-center overflow-hidden shrink-0 ring-2 ring-white/10">
                <img
                  src="/profile.png"
                  alt="Profile portrait"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 leading-tight">
                <div className="text-sm font-medium text-white/92">{portfolio.name}</div>
                <div className="text-[12px] text-white/55">{portfolio.role}</div>
              </div>
            </div>

            <div className="mt-5 hairline" />

            <nav className="mt-5 grid gap-3 text-sm">
              <Anchor href="#overview">Overview</Anchor>
              <Anchor href="#work">Featured work</Anchor>
              <Anchor href="#capabilities">Capabilities</Anchor>
              <Anchor href="#experience">Experience</Anchor>
              <Anchor href="#projects">Projects</Anchor>
              <Anchor href="#testimonials">Testimonials</Anchor>
              <Anchor href="#contact">Contact</Anchor>
            </nav>

            <div className="mt-5 hairline" />

            <div className="mt-5 grid gap-2 text-sm text-white/60">
              <div className="flex items-center justify-between">
                <span>Location</span>
                <span className="text-white/80">{portfolio.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Email</span>
                <span className="text-white/80">Available</span>
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <a className="btn-primary w-full" href="#contact">
                Hire me
              </a>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="pb-24">
          {/* Mobile header */}
          <div className="md:hidden flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-28 w-28 rounded-2xl glass grid place-items-center overflow-hidden shrink-0 ring-2 ring-white/10">
                <img
                  src="/profile.png"
                  alt="Profile portrait"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-medium text-white/92">{portfolio.name}</div>
                <div className="text-[12px] text-white/55">{portfolio.role}</div>
              </div>
            </div>
            <a className="btn-primary" href="#contact">
              Contact
            </a>
          </div>

          {/* Hero / Overview */}
          <section id="overview" className="pt-10 md:pt-2">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.02] px-4 py-2 text-xs text-white/68">
                <span className="h-1.5 w-1.5 rounded-full bg-tealglow-300/80 shadow-[0_0_18px_rgba(24,200,180,0.25)]" />
                Premium builds • calm UX • strong engineering
              </div>

              <h1 className="mt-7 text-balance text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
                <span className="display text-white">{portfolio.name}</span>
                <span className="text-white/70"> —</span>{' '}
                <span className="text-white/92">I craft modern software experiences with luxury polish.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-pretty text-white/70 leading-relaxed">
                Full‑stack developer with a UI/UX mindset. I build clean, scalable web apps with subtle depth, precise
                typography, and client‑ready presentation.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn-primary" href="#work">
                  View featured work
                </a>
                <a className="btn-ghost" href="/DharshanV-Resume.pdf" target="_blank" rel="noreferrer">
                  Download CV
                </a>
                <button
                  className="btn-ghost"
                  onClick={async () => {
                    await navigator.clipboard.writeText(portfolio.contact.email)
                    setCopied(true)
                    window.setTimeout(() => setCopied(false), 1400)
                  }}
                >
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
                <a className="btn-ghost" href={portfolio.contact.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </motion.div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { k: 'Focus', v: 'Full‑stack + UI refinement' },
                { k: 'Strength', v: 'Clean architecture' },
                { k: 'Delivery', v: 'Client‑ready builds' },
              ].map((m) => (
                <TiltCard key={m.k} className="p-6">
                  <div className="text-xs tracking-[0.26em] text-white/50">{m.k}</div>
                  <div className="mt-2 text-sm text-white/80">{m.v}</div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Featured work */}
          <section id="work" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">FEATURED</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    <span className="display">Selected</span> work
                  </h2>
                </div>
                <div className="hidden md:block text-sm text-white/55">A few projects with premium presentation.</div>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                {portfolio.projects.slice(0, 2).map((p) => (
                  <TiltCard key={p.title} className="p-7">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <div className="text-lg font-medium text-white/92">{p.title}</div>
                        <div className="mt-2 text-sm text-white/62">{p.subtitle}</div>
                      </div>
                      <div className="h-11 w-11 rounded-2xl border border-white/[0.10] bg-white/[0.03] grid place-items-center">
                        <div className="h-5 w-5 rounded-full bg-gradient-to-b from-champagne-200 to-champagne-600 opacity-90" />
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/[0.10] bg-white/[0.02] px-3 py-1 text-xs text-white/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 hairline" />
                    <ul className="mt-5 space-y-2 text-sm text-white/70">
                      {p.highlights.slice(0, 2).map((h) => (
                        <li key={h} className="flex gap-3">
                          <span className="mt-2 h-[6px] w-[6px] rounded-full bg-tealglow-300/60 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Capabilities (About + Skills combined, premium) */}
          <section id="capabilities" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">CAPABILITIES</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    Engineering with <span className="display">taste</span>
                  </h2>
                </div>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                <TiltCard className="p-7">
                  <div className="text-sm text-white/70 leading-relaxed">
                    I build modern, responsive applications with intentional motion and premium layout—without overdoing
                    animations or colors.
                  </div>
                  <div className="mt-6 grid gap-3">
                    {portfolio.aboutPoints.map((p) => (
                      <div
                        key={p}
                        className="rounded-xl2 border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white/70"
                      >
                        {p}
                      </div>
                    ))}
                  </div>
                </TiltCard>

                <div className="grid gap-5">
                  {portfolio.skills.map((g) => (
                    <TiltCard key={g.label} className="p-7">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-white/90">{g.label}</div>
                        <div className="h-8 w-8 rounded-xl2 border border-white/[0.10] bg-white/[0.02] grid place-items-center">
                          <div className="h-2 w-2 rounded-full bg-champagne-300/80 shadow-[0_0_18px_rgba(222,180,103,0.18)]" />
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {g.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-white/[0.10] bg-white/[0.02] px-3 py-1 text-xs text-white/70 transition hover:border-champagne-200/30 hover:bg-champagne-200/10 hover:text-white"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>

          {/* How I work / Process */}
          <section id="process" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">PROCESS</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    How I <span className="display">work</span>
                  </h2>
                </div>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {portfolio.process.map((step, i) => (
                  <TiltCard key={step.label} className="p-7">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-white/[0.04] border border-white/[0.12] grid place-items-center text-xs text-white/70">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div className="text-sm font-medium text-white/92">{step.label}</div>
                    </div>
                    <p className="mt-4 text-sm text-white/70 leading-relaxed">{step.description}</p>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Experience */}
          <section id="experience" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">EXPERIENCE</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    <span className="display">Work</span> history
                  </h2>
                </div>
              </div>
              <div className="mt-10 relative">
                <div className="absolute left-3 top-0 bottom-0 hidden md:block">
                  <div className="w-px h-full bg-gradient-to-b from-transparent via-white/25 to-transparent" />
                </div>
                <div className="space-y-6">
                  {portfolio.experience.map((x) => (
                    <div key={x.company} className="relative pl-0 md:pl-10">
                      <div className="absolute left-0 md:left-3.5 top-3 -translate-x-1/2">
                        <div className="h-3 w-3 rounded-full bg-champagne-300 shadow-[0_0_18px_rgba(222,180,103,0.5)]" />
                      </div>
                      <TiltCard className="p-7">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                          <div>
                            <div className="text-xs uppercase tracking-[0.22em] text-white/45">{x.timeframe}</div>
                            <div className="mt-2 text-lg font-medium text-white/92">{x.title}</div>
                            <div className="mt-1 text-sm text-white/60">{x.company}</div>
                          </div>
                          <div className="lg:max-w-2xl">
                            <ul className="space-y-2 text-sm text-white/70">
                              {x.bullets.map((b) => (
                                <li key={b} className="flex gap-3">
                                  <span className="mt-2 h-[6px] w-[6px] rounded-full bg-champagne-300/70 shrink-0" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>

          {/* Projects (premium grid) */}
          <section id="projects" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">PROJECTS</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    Project <span className="display">catalog</span>
                  </h2>
                </div>
                <a
                  className="hidden md:inline-flex btn-ghost"
                  href={portfolio.contact.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {projectFilters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setProjectFilter(f.id)}
                    className={`rounded-full border px-3 py-1 transition ${
                      projectFilter === f.id
                        ? 'border-champagne-300/80 bg-champagne-300/15 text-white'
                        : 'border-white/[0.10] bg-white/[0.02] text-white/70 hover:border-white/[0.18]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {filteredProjects.map((p) => (
                  <TiltCard key={p.title} className="group p-7">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <div className="text-lg font-medium text-white/92">{p.title}</div>
                        <div className="mt-2 text-sm text-white/62">{p.subtitle}</div>
                      </div>
                      <div className="h-10 w-10 rounded-2xl border border-white/[0.10] bg-white/[0.02] grid place-items-center">
                        <div className="h-5 w-5 rounded-full bg-gradient-to-b from-white/60 to-white/0 opacity-70" />
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/[0.10] bg-white/[0.02] px-3 py-1 text-xs text-white/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 rounded-xl2 border border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-5">
                      <div className="text-xs tracking-[0.22em] text-white/55">SUMMARY</div>
                      <div className="mt-3 text-sm text-white/70 leading-relaxed">
                        {p.highlights[0] ?? 'Premium project presentation.'}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        {p.liveHref && (
                          <a
                            href={p.liveHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/[0.16] bg-white/[0.03] px-3 py-1 text-white/80 hover:border-champagne-300/60 hover:bg-champagne-300/10 transition"
                          >
                            Live
                          </a>
                        )}
                        {p.codeHref && (
                          <a
                            href={p.codeHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/[0.16] bg-white/[0.03] px-3 py-1 text-white/80 hover:border-champagne-300/60 hover:bg-champagne-300/10 transition"
                          >
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Testimonials */}
          <section id="testimonials" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">TESTIMONIALS</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    What people <span className="display">say</span>
                  </h2>
                </div>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {portfolio.testimonials.map((t) => (
                  <TiltCard key={t.name + t.role} className="p-6 flex flex-col justify-between">
                    <p className="text-sm text-white/75 leading-relaxed">“{t.quote}”</p>
                    <div className="mt-5 pt-4 border-t border-white/[0.06] text-xs text-white/65">
                      <div className="font-medium text-white/90">{t.name}</div>
                      <div className="mt-0.5">{t.role}</div>
                      <div className="mt-0.5 text-white/45">{t.relation}</div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Contact */}
          <section id="contact" className="pt-16">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.26em] text-white/50">CONTACT</div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                    Let’s build something <span className="display">premium</span>
                  </h2>
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_420px] items-start">
                <TiltCard className="p-7">
                  <div className="text-sm text-white/70 leading-relaxed">
                    If you want a calm, luxury UI with strong engineering, send a short brief and timeline. I’ll reply
                    with a clear plan.
                  </div>
                  <div className="mt-6 grid gap-3 text-sm text-white/70">
                    <div className="rounded-xl2 border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                      Email: <span className="text-white/90">{portfolio.contact.email}</span>
                    </div>
                    <div className="rounded-xl2 border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                      LinkedIn:{' '}
                      <a
                        className="underline decoration-white/20 hover:decoration-white/50"
                        href={portfolio.contact.linkedin}
                        target="_blank"
                        rel="noreferrer"
                      >
                        connect
                      </a>
                    </div>
                    <div className="rounded-xl2 border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                      GitHub:{' '}
                      <a
                        className="underline decoration-white/20 hover:decoration-white/50"
                        href={portfolio.contact.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        projects
                      </a>
                    </div>
                  </div>
                </TiltCard>

                <TiltCard className="p-7">
                  <form
                    className="grid gap-4"
                    onSubmit={(e) => {
                      e.preventDefault()
                      const form = e.currentTarget
                      const fd = new FormData(form)
                      const name = String(fd.get('name') || '')
                      const email = String(fd.get('email') || '')
                      const subject = String(fd.get('subject') || '')
                      const message = String(fd.get('message') || '')
                      const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)
                      const mailto = `mailto:${portfolio.contact.email}?subject=${encodeURIComponent(
                        subject,
                      )}&body=${body}`
                      window.location.href = mailto
                    }}
                  >
                    <div className="grid gap-2">
                      <label className="text-xs tracking-[0.22em] text-white/55">NAME</label>
                      <input
                        name="name"
                        required
                        className="h-11 rounded-xl2 border border-white/[0.10] bg-white/[0.02] px-4 text-sm text-white/90 placeholder:text-white/35 focus:border-champagne-200/30 focus:bg-white/[0.03] transition"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs tracking-[0.22em] text-white/55">EMAIL</label>
                      <input
                        name="email"
                        type="email"
                        required
                        className="h-11 rounded-xl2 border border-white/[0.10] bg-white/[0.02] px-4 text-sm text-white/90 placeholder:text-white/35 focus:border-champagne-200/30 focus:bg-white/[0.03] transition"
                        placeholder="you@domain.com"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs tracking-[0.22em] text-white/55">SUBJECT</label>
                      <input
                        name="subject"
                        required
                        className="h-11 rounded-xl2 border border-white/[0.10] bg-white/[0.02] px-4 text-sm text-white/90 placeholder:text-white/35 focus:border-champagne-200/30 focus:bg-white/[0.03] transition"
                        placeholder="Project inquiry"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs tracking-[0.22em] text-white/55">MESSAGE</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        className="rounded-xl2 border border-white/[0.10] bg-white/[0.02] px-4 py-3 text-sm text-white/90 placeholder:text-white/35 focus:border-champagne-200/30 focus:bg-white/[0.03] transition resize-none"
                        placeholder="What are you building? What’s the timeline?"
                      />
                    </div>
                    <button className="btn-primary mt-1" type="submit">
                      Send (opens email)
                    </button>
                  </form>
                </TiltCard>
              </div>
            </motion.div>
          </section>

          <footer className="pt-16">
            <div className="hairline" />
            <div className="py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="text-sm text-white/55">
                © {new Date().getFullYear()} {portfolio.name}. Premium minimal portfolio.
              </div>
              <div className="text-sm text-white/55 flex flex-wrap gap-4">
                <Anchor href={portfolio.contact.github}>GitHub</Anchor>
                <Anchor href={portfolio.contact.linkedin}>LinkedIn</Anchor>
                <Anchor href={portfolio.contact.portfolio}>Reference</Anchor>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}

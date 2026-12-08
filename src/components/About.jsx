import { MapPin, Quote, Target, Wrench } from 'lucide-react'
import {
  aboutHighlights,
  aboutParagraphs,
  profile,
} from '../data/resume'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const glance = [
  { icon: Target, label: 'Focus', value: 'Business & executive design' },
  { icon: Wrench, label: 'Tools', value: 'PowerPoint · ThinkCell' },
  { icon: MapPin, label: 'Based in', value: profile.location },
]

export default function About() {
  return (
    <section id="about" className="section-y bg-mist dark:bg-night-section">
      <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="About Me"
            title="Design that turns complexity into clarity."
          />

          <div className="mt-6 space-y-5">
            {aboutParagraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-base leading-relaxed text-ink/75 dark:text-night-muted sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {aboutHighlights.map((highlight, index) => (
              <Reveal key={highlight.label} delay={0.1 + index * 0.06}>
                <div className="card h-full p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-royal dark:text-night-accent">
                    {highlight.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-navy dark:text-night-text">
                    {highlight.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="w-full">
          <div className="relative overflow-hidden rounded-3xl border border-navy/10 bg-navy p-6 text-white shadow-card dark:border-night-border dark:bg-night-card dark:shadow-none sm:p-8">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-royal/25 blur-2xl"
              aria-hidden="true"
            />
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-base font-extrabold tracking-tight ring-1 ring-white/15">
                BV
              </span>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.12em]">
                  {profile.name}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/55">
                  {profile.role}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              {glance.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white/85">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                      {label}
                    </p>
                    <p className="text-sm font-medium text-white/90 [overflow-wrap:anywhere]">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <Quote
                className="h-5 w-5 text-royal dark:text-night-accent"
                aria-hidden="true"
              />
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Every deck should make the next decision easier. I design for
                clarity, credibility and impact.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

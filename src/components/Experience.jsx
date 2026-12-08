import { Briefcase, CalendarDays, CheckCircle2, MapPin } from 'lucide-react'
import { experiences } from '../data/resume'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section-y bg-white dark:bg-night">
      <div className="container-x">
        <SectionHeading
          eyebrow="Professional Experience"
          title="A track record of executive-ready design."
          description="Hands-on experience delivering business-critical presentations, brand-compliant documents and visual frameworks for corporate teams and clients."
        />

        <div className="relative mt-10 sm:mt-12">
          <div
            className="absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-royal/40 via-navy/15 to-transparent dark:via-night-border sm:left-[19px]"
            aria-hidden="true"
          />

          <ol className="space-y-6 sm:space-y-8">
            {experiences.map((job, index) => (
              <li key={job.company} className="relative pl-10 sm:pl-14">
                <span
                  className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-royal/20 bg-white text-royal shadow-soft dark:border-night-accent/30 dark:bg-night-card dark:text-night-accent dark:shadow-none sm:h-10 sm:w-10"
                  aria-hidden="true"
                >
                  <Briefcase className="h-4 w-4" />
                </span>

                <Reveal delay={index * 0.08}>
                  <article className="card p-5 transition-shadow duration-300 hover:shadow-card sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-bold leading-snug text-navy dark:text-night-text sm:text-xl">
                          {job.position}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-royal dark:text-night-accent">
                          {job.company}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink/55 dark:text-night-muted">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {job.location}
                        </p>
                      </div>

                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-navy/75 dark:bg-white/[0.04] dark:text-night-muted">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink/65 dark:text-night-muted">
                      {job.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-royal dark:text-night-accent"
                            aria-hidden="true"
                          />
                          <span className="text-sm leading-relaxed text-ink/75 dark:text-night-muted">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

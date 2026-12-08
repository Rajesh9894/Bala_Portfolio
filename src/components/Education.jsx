import { GraduationCap, Languages as LanguagesIcon, MapPin } from 'lucide-react'
import { education, languages } from '../data/resume'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="section-y bg-white dark:bg-night">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="Education"
            title="A solid academic foundation."
            description="Formal education in computer science, complemented by continuous hands-on learning in design and business communication."
          />

          <ol className="relative mt-10 space-y-6">
            <div
              className="absolute bottom-3 left-[15px] top-3 w-px bg-gradient-to-b from-royal/40 via-navy/15 to-transparent dark:via-night-border"
              aria-hidden="true"
            />

            {education.map((item, index) => (
              <li key={item.institution} className="relative pl-10 sm:pl-14">
                <span
                  className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-royal/20 bg-white text-royal shadow-soft dark:border-night-accent/30 dark:bg-night-card dark:text-night-accent dark:shadow-none sm:h-10 sm:w-10"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-4 w-4" />
                </span>

                <Reveal delay={index * 0.06}>
                  <article className="card p-5 transition-shadow duration-300 hover:shadow-card sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="rounded-full bg-royal-soft px-3 py-1 text-xs font-bold text-royal dark:bg-night-accent/10 dark:text-night-accent">
                        {item.duration}
                      </span>
                      <span className="text-xs font-semibold text-navy/70 dark:text-night-muted">
                        {item.score}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-bold text-navy dark:text-night-text sm:text-lg">
                      {item.qualification}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink/70 dark:text-night-muted">
                      {item.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink/50 dark:text-night-muted/80">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.15} className="w-full">
          <div className="card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white dark:bg-night-accent/15 dark:text-night-accent">
                <LanguagesIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-navy dark:text-night-text">Languages</h3>
                <p className="text-xs font-medium text-ink/50 dark:text-night-muted">
                  Communication proficiency
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {languages.map((language) => (
                <li
                  key={language.name}
                  className="rounded-xl border border-navy/10 bg-mist/60 px-4 py-3 dark:border-night-border dark:bg-white/[0.03]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-navy dark:text-night-text">
                      {language.name}
                    </span>
                    <span className="chip !border-transparent !bg-white !px-2.5 !py-1 text-[11px] dark:!bg-night">
                      {language.level}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs leading-relaxed text-ink/55 dark:text-night-muted">
              Comfortable presenting ideas clearly to teams, stakeholders and
              clients in both languages.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

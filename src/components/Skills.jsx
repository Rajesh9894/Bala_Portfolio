import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  LayoutTemplate,
  Palette,
  Presentation,
  Shapes,
  Sparkles,
} from 'lucide-react'
import { skills } from '../data/resume'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const iconMap = {
  presentation: Presentation,
  palette: Palette,
  briefcase: Briefcase,
  layout: LayoutTemplate,
  building: Building2,
  chart: BarChart3,
  book: BookOpen,
  sparkles: Sparkles,
  shapes: Shapes,
}

export default function Skills() {
  return (
    <section id="skills" className="section-y bg-mist dark:bg-night-section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title="The craft behind every polished deck."
          description="A focused toolkit spanning slide design, data visualization and business storytelling — built to meet corporate standards."
          align="center"
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = iconMap[skill.icon] ?? Sparkles
            return (
              <Reveal key={skill.title} delay={(index % 3) * 0.05}>
                <article className="group card flex h-full items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-card dark:hover:border-night-accent/40 dark:hover:shadow-none">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-soft text-royal transition-colors duration-300 dark:bg-night-accent/10 dark:text-night-accent group-hover:bg-royal group-hover:text-white dark:group-hover:bg-night-accent dark:group-hover:text-night">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-navy dark:text-night-text sm:text-base">
                      {skill.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/60 dark:text-night-muted">
                      {skill.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

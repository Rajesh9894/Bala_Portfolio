import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react'
import { profile } from '../data/resume'
import ProfilePhoto from './ProfilePhoto'
import WhatsAppIcon from './WhatsAppIcon'
import { useResume } from '../context/ResumeContext'

const chips = ['Executive Decks', 'Pitch Decks', 'Infographics', 'Data Visualization']

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const { downloadResume } = useResume()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-royal/10 blur-3xl dark:bg-royal/20 sm:h-96 sm:w-96" />
        <div className="absolute -left-32 top-40 h-64 w-64 rounded-full bg-navy/5 blur-3xl dark:bg-royal/10" />
      </div>

      <div className="container-x grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.span variants={item} className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-royal-soft/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-royal dark:border-night-accent/30 dark:bg-night-accent/10 dark:text-night-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.role}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy dark:text-night-text sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-xl font-semibold leading-snug text-navy dark:text-night-text sm:text-2xl lg:text-[1.7rem]"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-base leading-relaxed text-ink/65 dark:text-night-muted sm:text-lg"
          >
            {profile.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a href="#experience" className="btn-primary w-full sm:w-auto">
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-navy w-full sm:w-auto">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
            <a
              href={profile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full bg-[#25D366] text-[#062B16] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1FC55B] hover:shadow-lift active:translate-y-0 dark:shadow-none sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <a
              href={profile.resumePath}
              download
              onClick={(event) => {
                event.preventDefault()
                downloadResume()
              }}
              className="btn-outline w-full sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Core specializations"
          >
            {chips.map((chip) => (
              <li key={chip} className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-royal dark:bg-night-accent" aria-hidden="true" />
                {chip}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="w-full lg:pl-4">
          <ProfilePhoto />
        </div>
      </div>
    </section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import profilePhoto from './image.png'

export default function ProfilePhoto() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={
        prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[320px] sm:max-w-sm lg:max-w-[440px] lg:pr-4"
    >
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.75rem] bg-gradient-to-br from-royal/10 via-mist to-transparent dark:from-royal/20 dark:via-night-card dark:to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-[1.75rem] border border-navy/15 bg-navy/[0.04] dark:border-night-border dark:bg-white/[0.04] sm:translate-x-4 sm:translate-y-4 sm:rounded-[2rem]"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-navy/15 bg-mist shadow-lift dark:border-night-border dark:bg-night-card dark:shadow-none sm:rounded-[2rem]">
        <img
          src={profilePhoto}
          alt="Balamurugan - Business Design Specialist"
          width={1096}
          height={1417}
          loading="eager"
          decoding="async"
          className="block h-auto w-full object-cover"
        />
      </div>

      <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-navy/10 bg-white px-3 py-2 shadow-card dark:border-night-border dark:bg-night-card dark:shadow-none sm:left-auto sm:right-3 sm:translate-x-0">
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-royal dark:bg-night-accent"
          aria-hidden="true"
        />
        <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-navy dark:text-night-text sm:text-[11px]">
          Business Design Specialist
        </span>
      </div>
    </motion.div>
  )
}

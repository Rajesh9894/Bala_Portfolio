import { motion, useReducedMotion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

const bars = [
  { height: 42, tone: '#93B4F5' },
  { height: 64, tone: '#5B8DEF' },
  { height: 52, tone: '#3B6FE5' },
  { height: 84, tone: '#2563EB' },
  { height: 70, tone: '#1D4FD8' },
]

function SlideCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative z-10 rounded-3xl border border-navy/10 bg-white p-5 shadow-lift sm:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#F87171]" />
          <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
          <span className="h-2 w-2 rounded-full bg-[#34D399]" />
        </div>
        <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-navy/60">
          Executive Deck
        </span>
      </div>

      <div className="mt-5 space-y-2">
        <div className="h-2.5 w-3/4 rounded-full bg-navy/80" />
        <div className="h-2 w-full rounded-full bg-navy/10" />
        <div className="h-2 w-5/6 rounded-full bg-navy/10" />
      </div>

      <div className="mt-5 grid grid-cols-[1.35fr_1fr] gap-3">
        <div className="rounded-2xl border border-navy/5 bg-mist/70 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-navy/50">
              Growth
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600">
              <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
              +24%
            </span>
          </div>
          <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
            {bars.map((bar, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md"
                style={{ height: `${bar.height}%`, backgroundColor: bar.tone }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-navy/5 bg-navy p-3 text-white">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
            Insight
          </span>
          <div className="relative mx-auto my-1 h-16 w-16" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="4"
              />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="#5B8DEF"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="72 100"
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-xs font-bold">
              72%
            </span>
          </div>
          <div className="space-y-1" aria-hidden="true">
            <div className="h-1.5 w-full rounded-full bg-white/15" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function FloatingMetric() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="absolute -left-3 top-6 z-20 rounded-2xl border border-navy/10 bg-white/95 p-3 shadow-card backdrop-blur sm:-left-6"
    >
      <p className="text-[10px] font-semibold uppercase tracking-wider text-navy/50">
        Clarity score
      </p>
      <p className="mt-0.5 text-xl font-extrabold text-navy">
        98<span className="text-sm font-bold text-royal">%</span>
      </p>
      <div className="mt-2 flex items-end gap-0.5" aria-hidden="true">
        {[30, 45, 38, 58, 52, 72, 82].map((h, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full bg-royal/70"
            style={{ height: `${h / 4}px` }}
          />
        ))}
      </div>
    </motion.div>
  )
}

function FloatingFramework() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute -bottom-5 -right-2 z-20 w-40 rounded-2xl border border-navy/10 bg-white/95 p-3 shadow-card backdrop-blur sm:-right-6 sm:w-48"
    >
      <p className="text-[10px] font-semibold uppercase tracking-wider text-navy/50">
        Visual framework
      </p>
      <svg
        viewBox="0 0 160 52"
        className="mt-2 h-12 w-full"
        role="img"
        aria-label="Abstract process flow diagram"
      >
        <line x1="20" y1="26" x2="64" y2="26" stroke="#CBD9F3" strokeWidth="2" />
        <line x1="96" y1="26" x2="140" y2="26" stroke="#CBD9F3" strokeWidth="2" />
        <circle cx="20" cy="26" r="9" fill="#0B2348" />
        <rect x="60" y="16" width="36" height="20" rx="6" fill="#2563EB" />
        <circle cx="140" cy="26" r="9" fill="#93B4F5" />
        <path d="M77 21v10M74 23l3-3 3 3" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>
  )
}

export default function HeroVisual() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg" aria-hidden="true">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-royal/10 via-mist to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
        style={{
          backgroundImage:
            'radial-gradient(#2563EB22 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse at center, black 55%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 55%, transparent 78%)',
        }}
      />

      <div
        className={
          prefersReducedMotion ? '' : 'animate-float-slow'
        }
      >
        <SlideCard />
      </div>

      <div className={prefersReducedMotion ? '' : 'animate-float'}>
        <FloatingMetric />
      </div>
      <div className={prefersReducedMotion ? '' : 'animate-float'}>
        <FloatingFramework />
      </div>

      <div className="absolute -right-4 top-2 z-0 flex gap-1.5 sm:-right-8">
        <span className="h-3 w-3 rounded-full bg-royal" />
        <span className="h-3 w-3 rounded-full bg-royal/50" />
        <span className="h-3 w-3 rounded-full bg-navy" />
      </div>
    </div>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle({
  className = '',
  showTooltip = true,
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'

  return (
    <div className={`group relative ${className}`}>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/10 bg-white text-navy transition-colors hover:border-royal/40 hover:text-royal dark:border-night-border dark:bg-night-card dark:text-night-text dark:hover:border-night-accent/60 dark:hover:text-night-accent"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'sun' : 'moon'}
            initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="inline-flex"
          >
            {isDark ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>

      {showTooltip ? (
        <span
          role="tooltip"
          aria-hidden="true"
          className="pointer-events-none invisible absolute right-0 top-full z-[80] mt-2 hidden whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-card transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 sm:block dark:bg-night-card dark:text-night-text dark:ring-1 dark:ring-night-border"
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}

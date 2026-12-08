import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, FileWarning, Mail, X } from 'lucide-react'
import { profile } from '../data/resume'
import { ResumeContext } from '../context/ResumeContext'

const messages = {
  missing:
    "The resume PDF hasn't been uploaded yet. Email me and I'll send it over directly.",
  error:
    "I couldn't verify the resume file right now. Please try again or email me directly.",
}

const toastContent = {
  missing: {
    icon: FileWarning,
    iconClasses:
      'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
    title: 'Resume not available yet',
    message: messages.missing,
  },
  error: {
    icon: AlertCircle,
    iconClasses:
      'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
    title: 'Resume download failed',
    message: messages.error,
  },
}

export function ResumeProvider({ children }) {
  const [notice, setNotice] = useState(null)
  const timer = useRef(null)

  const dismiss = useCallback(() => setNotice(null), [])

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const showNotice = useCallback((type) => {
    setNotice(type)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setNotice(null), 9000)
  }, [])

  const downloadResume = useCallback(async () => {
    try {
      const response = await fetch(profile.resumePath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a')
        link.href = profile.resumePath
        link.download = 'Balamurugan-Resume.pdf'
        link.rel = 'noopener'
        document.body.appendChild(link)
        link.click()
        link.remove()
        setNotice(null)
        return
      }

      showNotice('missing')
    } catch {
      showNotice('error')
    }
  }, [showNotice])

  const toast = notice ? toastContent[notice] : null
  const ToastIcon = toast?.icon

  return (
    <ResumeContext.Provider value={{ downloadResume }}>
      {children}

      <AnimatePresence>
        {toast ? (
          <motion.div
            key={notice}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-4 bottom-4 z-[70] sm:left-auto sm:right-6 sm:w-[380px]"
            role="status"
            aria-live="polite"
          >
            <div className="flex gap-3 rounded-2xl border border-navy/10 bg-white p-4 shadow-lift dark:border-night-border dark:bg-night-card dark:shadow-none">
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${toast.iconClasses}`}
              >
                <ToastIcon className="h-5 w-5" aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-navy dark:text-night-text">
                  {toast.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink/60 dark:text-night-muted">
                  {toast.message}
                </p>
                <a
                  href={profile.emailHref}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:text-[#1d4fd8] dark:text-night-accent dark:hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.email}
                </a>
              </div>

              <button
                type="button"
                onClick={dismiss}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink/40 transition-colors hover:bg-mist hover:text-navy dark:text-night-muted dark:hover:bg-white/5 dark:hover:text-night-text"
                aria-label="Dismiss resume notice"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ResumeContext.Provider>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronRight,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { navLinks, profile } from '../data/resume'
import { useResume } from '../context/ResumeContext'
import ThemeToggle from './ThemeToggle'

function Monogram({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="group flex items-center gap-3"
      aria-label="Balamurugan V — go to top"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-sm font-extrabold tracking-tight text-white shadow-soft transition-colors group-hover:bg-royal dark:bg-night-card dark:shadow-none dark:ring-1 dark:ring-night-border dark:group-hover:bg-royal">
        BV
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-night-text">
          Balamurugan<span className="text-royal dark:text-night-accent">.</span>V
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink/50 dark:text-night-muted">
          Business Design
        </span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const { downloadResume } = useResume()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const previousFocus = document.activeElement
    const panel = panelRef.current
    const focusables = () =>
      panel
        ? [...panel.querySelectorAll('a[href], button:not([disabled])')]
        : []

    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const elements = focusables()
      if (!elements.length) return

      const first = elements[0]
      const last = elements[elements.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
    }
  }, [open])

  const goTo = (event, href) => {
    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    const wasOpen = open
    setOpen(false)

    if (window.history.pushState) {
      window.history.pushState(null, '', href)
    } else {
      window.location.hash = href
    }

    const scroll = () =>
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })

    if (wasOpen) {
      window.setTimeout(scroll, 320)
    } else {
      scroll()
    }
  }

  const handleResume = (event) => {
    event.preventDefault()
    setOpen(false)
    downloadResume()
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-navy/10 bg-white/90 shadow-soft backdrop-blur-md dark:border-night-border dark:bg-night/90 dark:shadow-none'
            : 'border-transparent bg-white/70 backdrop-blur dark:bg-night/70'
        }`}
      >
        <nav
          className="container-x flex h-16 items-center justify-between gap-4 sm:h-[72px]"
          aria-label="Primary"
        >
          <Monogram />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => goTo(event, link.href)}
                    className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-royal dark:text-night-accent'
                        : 'text-ink/70 hover:text-navy dark:text-night-muted dark:hover:text-night-text'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-royal transition-transform duration-300 dark:bg-night-accent ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumePath}
              download
              onClick={handleResume}
              className="hidden items-center gap-2 rounded-xl bg-royal px-4 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#1d4fd8] hover:shadow-lift sm:inline-flex"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <ThemeToggle />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/10 bg-white text-navy transition-colors hover:border-royal/40 hover:text-royal dark:border-night-border dark:bg-night-card dark:text-night-text dark:hover:border-night-accent/60 dark:hover:text-night-accent lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-navy/50 backdrop-blur-sm dark:bg-black/70 lg:hidden"
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.aside
            key="menu-panel"
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-[100dvh] w-[88%] max-w-sm flex-col overflow-hidden bg-white pt-[env(safe-area-inset-top)] shadow-2xl dark:bg-night-section lg:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-navy/10 px-5 dark:border-night-border sm:h-[72px]">
              <Monogram onClick={(event) => goTo(event, '#home')} />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/10 bg-white text-navy transition-colors hover:border-royal/40 hover:text-royal dark:border-night-border dark:bg-night-card dark:text-night-text dark:hover:border-night-accent/60 dark:hover:text-night-accent"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-6"
              aria-label="Mobile"
            >
              <ul className="space-y-1">
                {navLinks.map((link, index) => {
                  const isActive = active === link.href
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => goTo(event, link.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                          isActive
                            ? 'bg-royal-soft text-royal dark:bg-royal/20 dark:text-night-accent'
                            : 'text-ink/80 hover:bg-mist hover:text-navy dark:text-night-muted dark:hover:bg-night-card dark:hover:text-night-text'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`text-[10px] font-bold tracking-[0.2em] ${
                              isActive
                                ? 'text-royal/60 dark:text-night-accent/70'
                                : 'text-ink/30 dark:text-night-muted/50'
                            }`}
                            aria-hidden="true"
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {link.label}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 ${
                            isActive
                              ? 'text-royal dark:text-night-accent'
                              : 'text-ink/25 dark:text-night-muted/50'
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6 border-t border-navy/10 pt-6 dark:border-night-border">
                <p className="px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40 dark:text-night-muted/70">
                  Get in touch
                </p>
                <div className="mt-2 space-y-1">
                  <a
                    href={profile.phoneHref}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-ink/70 transition-colors hover:bg-mist hover:text-navy dark:text-night-muted dark:hover:bg-night-card dark:hover:text-night-text"
                  >
                    <Phone
                      className="h-4 w-4 text-royal dark:text-night-accent"
                      aria-hidden="true"
                    />
                    {profile.phone}
                  </a>
                  <a
                    href={profile.emailHref}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-ink/70 transition-colors hover:bg-mist hover:text-navy dark:text-night-muted dark:hover:bg-night-card dark:hover:text-night-text [overflow-wrap:anywhere]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-royal dark:text-night-accent"
                      aria-hidden="true"
                    />
                    {profile.email}
                  </a>
                  <p className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink/70 dark:text-night-muted">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-royal dark:text-night-accent"
                      aria-hidden="true"
                    />
                    {profile.location}
                  </p>
                </div>
              </div>
            </nav>

            <div className="shrink-0 border-t border-navy/10 px-5 pt-4 pb-[calc(1.25rem_+_env(safe-area-inset-bottom))] dark:border-night-border">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40 dark:text-night-muted/70">
                  Appearance
                </span>
                <ThemeToggle showTooltip={false} />
              </div>
              <a
                href={profile.resumePath}
                download
                onClick={handleResume}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-4 py-3.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-[#1d4fd8] dark:shadow-none"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
              <p className="mt-3 text-center text-[11px] text-ink/40 dark:text-night-muted/70">
                {profile.role}
              </p>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  )
}

import { useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/resume'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import WhatsAppIcon from './WhatsAppIcon'

const RAW_FORMSPREE_ENDPOINT = (
  import.meta.env.VITE_FORMSPREE_ENDPOINT || ''
).trim()

const FORMSPREE_ENDPOINT = (() => {
  if (!RAW_FORMSPREE_ENDPOINT) return ''
  try {
    const url = new URL(RAW_FORMSPREE_ENDPOINT)
    return url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
})()

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 }

const initialForm = { name: '', email: '', subject: '', message: '' }

const fieldBase =
  'w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-night dark:text-night-text dark:placeholder:text-night-muted/70'
const fieldNormal =
  'border-navy/15 focus:border-royal focus:ring-royal/20 dark:border-night-border dark:focus:border-night-accent dark:focus:ring-night-accent/20'
const fieldInvalid =
  'border-red-500/60 focus:border-red-500 focus:ring-red-500/20 dark:border-red-400/60 dark:focus:border-red-400 dark:focus:ring-red-400/20'

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phone,
    href: profile.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: profile.emailHref,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: profile.location,
    href: null,
  },
]

function normalizeControlCharacters(value, keepLineBreaks) {
  return [...value]
    .map((character) => {
      const code = character.charCodeAt(0)
      if (keepLineBreaks && code === 10) return '\n'
      if (code < 32 || code === 127) return ' '
      return character
    })
    .join('')
}

function cleanLine(value) {
  return normalizeControlCharacters(value, false).replace(/\s+/g, ' ').trim()
}

function cleanMessage(value) {
  return normalizeControlCharacters(value.replace(/\r\n?/g, '\n'), true)
    .replace(/[^\S\n]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function sanitizeForm(values) {
  return {
    name: cleanLine(values.name).slice(0, LIMITS.name),
    email: cleanLine(values.email).slice(0, LIMITS.email),
    subject: cleanLine(values.subject).slice(0, LIMITS.subject),
    message: cleanMessage(values.message).slice(0, LIMITS.message),
  }
}

function validateForm(values) {
  const nextErrors = {}

  if (!values.name) {
    nextErrors.name = 'Please enter your full name.'
  }

  if (!values.email) {
    nextErrors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email)) {
    nextErrors.email = 'Please enter a valid email address.'
  }

  if (!values.subject) {
    nextErrors.subject = 'Please add a subject.'
  }

  if (!values.message) {
    nextErrors.message = 'Please write a short message.'
  }

  return nextErrors
}

async function getApiError(response) {
  if (response.status === 429) {
    return 'Too many messages have been sent right now. Please try again in a few minutes.'
  }

  try {
    const data = await response.json()
    if (Array.isArray(data.errors)) {
      const details = data.errors
        .map((error) => error?.message)
        .filter(Boolean)
        .join(' ')
      if (details) return details
    }
    if (typeof data.error === 'string' && data.error.trim()) {
      return data.error.trim()
    }
  } catch {
    return 'Your message could not be sent. Please try again in a moment.'
  }

  return 'Your message could not be sent. Please try again in a moment.'
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const submittingRef = useRef(false)

  const isSubmitting = status === 'submitting'

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({ ...previous, [name]: value }))

    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous }
        delete next[name]
        return next
      })
    }

    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (submittingRef.current) return

    const values = sanitizeForm(form)
    const nextErrors = validateForm(values)

    setForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFeedback('Please review the highlighted fields and try again.')
      return
    }

    if (!FORMSPREE_ENDPOINT) {
      setStatus('error')
      setFeedback(
        `The contact form isn't configured yet. Please email me directly at ${profile.email}.`,
      )
      return
    }

    submittingRef.current = true
    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...values,
          _subject: `Portfolio enquiry: ${values.subject}`,
          _replyto: values.email,
        }),
      })

      if (!response.ok) {
        setStatus('error')
        setFeedback(await getApiError(response))
        return
      }

      const firstName = values.name.split(' ')[0]

      setForm(initialForm)
      setErrors({})
      setStatus('success')
      setFeedback(
        `Thanks, ${firstName}. Your message has been sent and I'll get back to you soon.`,
      )
    } catch {
      setStatus('error')
      setFeedback(
        `I couldn't send your message right now. Please check your connection and try again, or email me at ${profile.email}.`,
      )
    } finally {
      submittingRef.current = false
    }
  }

  return (
    <section id="contact" className="section-y bg-mist dark:bg-night-section">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's Work Together"
              description="Have a deck, proposal or data story that needs to land with impact? Share a few details and let's make it clear, credible and compelling."
            />

            <div className="mt-8 space-y-3">
              {contactItems.map((contact) => {
                const Icon = contact.icon
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-soft text-royal transition-colors duration-300 dark:bg-night-accent/10 dark:text-night-accent group-hover:bg-royal group-hover:text-white dark:group-hover:bg-night-accent dark:group-hover:text-night">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/45 dark:text-night-muted/70">
                        {contact.label}
                      </span>
                      <span className="block truncate text-sm font-semibold text-navy dark:text-night-text sm:text-base">
                        {contact.value}
                      </span>
                    </span>
                    {contact.href ? (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink/30 transition-colors group-hover:text-royal dark:text-night-muted/50 dark:group-hover:text-night-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                  </>
                )

                return (
                  <Reveal key={contact.label} delay={0.05}>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="group flex items-center gap-3 rounded-2xl border border-navy/10 bg-white p-3.5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-card dark:border-night-border dark:bg-night-card dark:shadow-none dark:hover:border-night-accent/40 dark:hover:shadow-none sm:p-4"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-3 rounded-2xl border border-navy/10 bg-white p-3.5 shadow-soft dark:border-night-border dark:bg-night-card dark:shadow-none sm:p-4">
                        {content}
                      </div>
                    )}
                  </Reveal>
                )
              })}
            </div>

            <a
              href={profile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-5 w-full justify-center bg-[#25D366] text-[#062B16] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1FC55B] hover:shadow-lift active:translate-y-0 dark:shadow-none sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>

          <Reveal delay={0.1} className="w-full">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card p-5 sm:p-7"
              aria-labelledby="contact-form-title"
            >
              <h3
                id="contact-form-title"
                className="text-lg font-bold text-navy dark:text-night-text"
              >
                Send a message
              </h3>
              <p className="mt-1 text-sm text-ink/55 dark:text-night-muted">
                Fill in the details below to start the conversation.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-night-muted"
                  >
                    Full Name{' '}
                    <span className="text-red-500 dark:text-red-400" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={LIMITS.name}
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Your full name"
                    className={`${fieldBase} ${
                      errors.name ? fieldInvalid : fieldNormal
                    }`}
                  />
                  {errors.name ? (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-1">
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-night-muted"
                  >
                    Email Address{' '}
                    <span className="text-red-500 dark:text-red-400" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={LIMITS.email}
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@company.com"
                    className={`${fieldBase} ${
                      errors.email ? fieldInvalid : fieldNormal
                    }`}
                  />
                  {errors.email ? (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-night-muted"
                  >
                    Subject{' '}
                    <span className="text-red-500 dark:text-red-400" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={LIMITS.subject}
                    value={form.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    placeholder="Project or role"
                    className={`${fieldBase} ${
                      errors.subject ? fieldInvalid : fieldNormal
                    }`}
                  />
                  {errors.subject ? (
                    <p
                      id="subject-error"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-night-muted"
                  >
                    Message{' '}
                    <span className="text-red-500 dark:text-red-400" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    maxLength={LIMITS.message}
                    value={form.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Tell me about the presentation or project…"
                    className={`${fieldBase} resize-y ${
                      errors.message ? fieldInvalid : fieldNormal
                    }`}
                  />
                  {errors.message ? (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {status === 'success' || status === 'error' ? (
                <div
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live={status === 'error' ? 'assertive' : 'polite'}
                  className={`mt-5 flex gap-3 rounded-xl border p-3.5 text-sm ${
                    status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                      : 'border-red-500/30 bg-red-50 text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">{feedback}</p>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </button>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/45 dark:text-night-muted/70">
                Your message is sent directly to my inbox via Formspree. No data
                is stored on this site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

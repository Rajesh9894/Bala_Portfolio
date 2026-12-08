import { ArrowUp, Download, Mail, MapPin, Phone } from 'lucide-react'
import { navLinks, profile } from '../data/resume'
import { useResume } from '../context/ResumeContext'
import WhatsAppIcon from './WhatsAppIcon'

export default function Footer() {
  const year = new Date().getFullYear()
  const { downloadResume } = useResume()

  return (
    <footer className="bg-navy text-white dark:border-t dark:border-night-border dark:bg-[#080F1C]">
      <div className="container-x py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-sm font-extrabold ring-1 ring-white/15">
                BV
              </span>
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.12em]">
                  {profile.name}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                  {profile.role}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Crafting executive decks, pitch decks and data stories that turn
              complex business ideas into clear, confident communication.
            </p>
            <a
              href={profile.resumePath}
              download
              onClick={(event) => {
                event.preventDefault()
                downloadResume()
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-1 text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={profile.phoneHref}
                  className="flex items-center gap-2.5 py-1 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-royal dark:text-night-accent" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.emailHref}
                  className="flex items-center gap-2.5 py-1 text-sm font-medium text-white/70 transition-colors hover:text-white [overflow-wrap:anywhere]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-royal dark:text-night-accent" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm font-medium text-white/70">
                <MapPin className="h-4 w-4 shrink-0 text-royal dark:text-night-accent" aria-hidden="true" />
                {profile.location}
              </li>
              <li>
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 py-1 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 py-1 text-xs font-semibold text-white/60 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

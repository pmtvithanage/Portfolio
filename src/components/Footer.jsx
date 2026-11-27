import { GithubIcon, LinkedInIcon, MailIcon } from './icons'
import { CONTACT } from '../insert/contact'
import { HERO } from '../insert/hero'

const SOCIAL_LINKS = [
  {
    label: 'Email',
    href: `mailto:${CONTACT.email}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: 'LinkedIn',
    href: CONTACT.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'GitHub',
    href: CONTACT.github,
    icon: GithubIcon,
    external: true,
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-xs sm:text-sm">
          &copy; {year} {HERO.name}. All rights reserved.
        </p>

        <ul className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-800 text-neutral-400 transition-colors duration-150 hover:border-neutral-600 hover:text-white"
                >
                  <Icon />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}

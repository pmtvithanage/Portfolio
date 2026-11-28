import { useState } from 'react'
import emailjs from '@emailjs/browser'
import resumePdf from '../assets/CV_Pasan_Mihiranga.pdf'
import { GithubIcon, LinkedInIcon, MailIcon } from './icons'
import { Section, SectionHeader } from './Section'
import { CONTACT } from '../insert/contact'

/*
  EmailJS setup:
  Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, and YOUR_PUBLIC_KEY with your
  actual EmailJS credentials from https://www.emailjs.com/ after creating a
  free account and email template there.

  The credentials are read from environment variables in the .env file at the
  project root (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID,
  VITE_EMAILJS_PUBLIC_KEY). In your EmailJS template, use the variables
  {{name}}, {{email}}, {{message}}, and {{time}}.
*/

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: CONTACT.linkedin,
    href: CONTACT.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: CONTACT.github,
    href: CONTACT.github,
    icon: GithubIcon,
    external: true,
  },
]

const INITIAL_FORM = { name: '', email: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form) {
  const errors = {}
  if (!form.name.trim()) {
    errors.name = 'Please enter your name.'
  }
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.message.trim()) {
    errors.message = 'Please enter a message.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (status === 'success' || status === 'error') {
      setStatus('idle')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setStatus('sending')

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setStatus('success')
        setForm(INITIAL_FORM)
      })
      .catch((error) => {
        console.error('EmailJS error:', error)
        setStatus('error')
      })
  }

  const inputClassName =
    'mt-2 w-full rounded-md border border-neutral-900 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors duration-150 focus:-outline-offset-4 focus:outline-2 focus:outline-neutral-900'

  return (
    <Section
      id="contact"
      bordered={false}
      className="bg-neutral-950 text-white"
    >
      <SectionHeader
        label="Contact"
        labelClassName="text-neutral-400"
        dividerClassName="bg-neutral-800"
      >
        <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s work together.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-neutral-400 sm:text-lg">
          Whether you have a question, an opportunity, or just want to say hi
          — my inbox is always open.
        </p>
      </SectionHeader>

      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <ul className="space-y-5">
            {CONTACT_LINKS.map((link) => {
              const Icon = link.icon
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    className="group inline-flex items-center gap-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-700 text-white transition-colors duration-150 group-hover:border-white">
                      <Icon />
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold text-white">
                        {link.label}
                      </span>
                      <span className="block text-neutral-400 transition-colors duration-150 group-hover:text-white">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            href={resumePdf}
            download="CV_Pasan_Mihiranga.pdf"
            className="mt-10 inline-flex items-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors duration-150 hover:bg-neutral-200"
          >
            Download Resume
          </a>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-white"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              className={inputClassName}
            />
            {errors.name && (
              <p className="mt-2 text-xs text-neutral-400">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-white"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              className={inputClassName}
            />
            {errors.email && (
              <p className="mt-2 text-xs text-neutral-400">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-white"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Your message"
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              className={`${inputClassName} resize-y`}
            />
            {errors.message && (
              <p className="mt-2 text-xs text-neutral-400">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-md bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors duration-150 hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p
              role="status"
              className="rounded-md border border-white px-4 py-3 text-sm font-medium text-white"
            >
              ✓ Message sent — I&apos;ll get back to you soon!
            </p>
          )}
          {status === 'error' && (
            <p
              role="alert"
              className="rounded-md border border-neutral-500 px-4 py-3 text-sm font-medium text-neutral-300"
            >
              ✕ Something went wrong — please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </Section>
  )
}

import { Section, SectionHeader } from './Section'
import { EDUCATION } from '../insert/education'

export default function Education() {
  return (
    <Section id="education" className="bg-neutral-100">
      <SectionHeader label="Education" />
      <div className="mt-12 space-y-6">
        {EDUCATION.map((entry) => (
          <article
            key={entry.institution}
            className="border-l-4 border-black bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-base font-semibold tracking-tight text-neutral-900">
                  {entry.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-neutral-700">
                  {entry.degree}
                </p>
              </div>
              <p className="text-sm text-neutral-400 sm:shrink-0">
                {entry.duration}
              </p>
            </div>

            {entry.details.length > 0 && (
              <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-neutral-400">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

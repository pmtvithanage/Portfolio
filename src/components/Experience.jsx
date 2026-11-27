import { Section, SectionHeader } from './Section'
import { EXPERIENCE } from '../insert/experience'

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader label="Experience" />
      <div className="mt-12 space-y-6">
        {EXPERIENCE.map((entry) => (
          <article
            key={entry.role}
            className="border-l-4 border-black bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-base font-semibold tracking-tight text-neutral-900">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-neutral-700">
                  {entry.company}
                </p>
              </div>
              <p className="text-sm text-neutral-400 sm:shrink-0">
                {entry.duration}
              </p>
            </div>

            <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-neutral-400">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

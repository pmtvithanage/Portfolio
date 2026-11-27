import { Section, SectionHeader } from './Section'
import { TIMELINE } from '../insert/timeline'

export default function Timeline() {
  return (
    <Section id="timeline">
      <SectionHeader label="Timeline" />
      <ol className="mt-12 max-w-2xl space-y-12 border-l border-neutral-900 pl-8">
        {TIMELINE.map((item, index) => {
          const isLatest = index === TIMELINE.length - 1
          return (
            <li key={item.milestone} className="relative">
              <span
                aria-hidden="true"
                className={
                  isLatest
                    ? 'absolute -left-[39px] top-0.5 h-3.5 w-3.5 rounded-full border border-neutral-900 bg-neutral-900'
                    : 'absolute -left-[37px] top-1 h-2.5 w-2.5 rounded-full border border-neutral-900 bg-white'
                }
              />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
                {item.year}
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-neutral-900">
                {item.milestone}
              </p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

import { Section, SectionHeader } from './Section'
import { SKILLS } from '../insert/skills'

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader label="Skills" />
      <ul className="mt-12 divide-y divide-neutral-200">
        {SKILLS.categories.map((category) => (
          <li
            key={category.name}
            className="grid gap-x-8 gap-y-4 py-8 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr]"
          >
            <h3 className="text-sm font-semibold text-neutral-900">
              {category.name}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {category.items.map((item) => (
                <li key={item}>
                  <span className="inline-block rounded-full border border-neutral-900 bg-transparent px-4 py-1.5 text-sm text-neutral-600 transition-colors duration-150 hover:bg-neutral-900 hover:text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}

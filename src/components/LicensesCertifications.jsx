import { Section, SectionHeader } from './Section'
import { LICENSES, CERTIFICATIONS } from '../insert/licenses-certifications'

const CATEGORIES = [
  { title: 'Licenses', entries: LICENSES },
  { title: 'Certifications', entries: CERTIFICATIONS },
]
const hasEntries = CATEGORIES.some((category) => category.entries.length > 0)

export default function LicensesCertifications() {
  return (
    <Section id="licenses-certifications" className="bg-neutral-100">
      <SectionHeader label="Licenses & Certifications" />
      {!hasEntries ? (
        <p className="mt-12 text-sm leading-relaxed text-neutral-500">
          Licenses and certifications will be listed here.
        </p>
      ) : (
        <div className="mt-12 space-y-10">
          {CATEGORIES.map((category) => (
            category.entries.length > 0 && (
              <section key={category.title} aria-label={category.title}>
                <h3 className="mb-4 text-sm font-semibold text-neutral-900">
                  {category.title}
                </h3>
                <ul
                  aria-label={`${category.title} entries`}
                  tabIndex={0}
                  className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
                >
                  {category.entries.map((entry) => (
                    <li
                      key={entry.name}
                      className="w-[min(85vw,24rem)] shrink-0 snap-start overflow-hidden border-l-4 border-black bg-white"
                    >
                      {entry.imageUrl && (
                        <a
                          href={entry.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View full certificate for ${entry.name}`}
                        >
                          <img
                            src={entry.imageUrl}
                            alt={`Certificate for ${entry.name}, awarded to ${entry.recipient}`}
                            loading="lazy"
                            className="aspect-[4/3] w-full border-b border-neutral-200 object-contain"
                          />
                        </a>
                      )}
                      <div className="p-6">
                        <h4 className="text-base font-semibold tracking-tight text-neutral-900">
                          {entry.name}
                        </h4>
                        <dl className="mt-4 space-y-2 text-sm">
                          {entry.recipient && (
                            <div>
                              <dt className="inline font-medium text-neutral-900">
                                Awarded to:{' '}
                              </dt>
                              <dd className="inline text-neutral-600">
                                {entry.recipient}
                              </dd>
                            </div>
                          )}
                          <div>
                            <dt className="inline font-medium text-neutral-900">
                              Issued by:{' '}
                            </dt>
                            <dd className="inline text-neutral-600">
                              {entry.issuer}
                            </dd>
                          </div>
                          {entry.cohort && (
                            <div>
                              <dt className="inline font-medium text-neutral-900">
                                Cohort:{' '}
                              </dt>
                              <dd className="inline text-neutral-600">
                                {entry.cohort}
                              </dd>
                            </div>
                          )}
                          {entry.issued && (
                            <div>
                              <dt className="inline font-medium text-neutral-900">
                                Issued:{' '}
                              </dt>
                              <dd className="inline text-neutral-600">
                                {entry.issued}
                              </dd>
                            </div>
                          )}
                          {entry.credentialId && (
                            <div>
                              <dt className="inline font-medium text-neutral-900">
                                Credential ID:{' '}
                              </dt>
                              <dd className="inline text-neutral-600">
                                {entry.credentialId}
                              </dd>
                            </div>
                          )}
                        </dl>
                        {entry.skills?.length > 0 && (
                          <div className="mt-5">
                            <h5 className="text-sm font-medium text-neutral-900">
                              Skills
                            </h5>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {entry.skills.map((skill) => (
                                <li
                                  key={skill}
                                  className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600"
                                >
                                  {skill}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {entry.url && (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-block text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-500"
                          >
                            Verify credential
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          ))}
        </div>
      )}
    </Section>
  )
}

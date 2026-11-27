import { ExternalLinkIcon, GithubIcon } from './icons'

export default function ProjectCard({ name, description, tech = [], github, demo }) {
  const hasLinks = Boolean(github || demo)

  return (
    <article className="flex flex-col rounded-lg border border-neutral-900 bg-white p-6 transition-shadow duration-150 hover:shadow-md">
      <h3 className="text-base font-semibold tracking-tight text-neutral-900">
        {name}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        {description}
      </p>

      {tech.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600"
            >
              {item}
            </li>
          ))}
        </ul>
      )}

      {hasLinks && (
        <div className="mt-auto pt-6">
          <div className="flex items-center gap-5 border-t border-neutral-100 pt-5">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 transition-opacity duration-150 hover:opacity-60"
              >
                <GithubIcon />
                GitHub
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 transition-opacity duration-150 hover:opacity-60"
              >
                <ExternalLinkIcon />
                Live Demo
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

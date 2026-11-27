import ProjectCard from './ProjectCard'
import { Section, SectionHeader } from './Section'
import { PROJECTS } from '../insert/projects'

export default function Projects() {
  return (
    <Section id="projects" className="bg-neutral-100">
      <SectionHeader label="Projects" />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </Section>
  )
}

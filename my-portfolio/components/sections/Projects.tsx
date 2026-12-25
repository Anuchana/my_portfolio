import Container from "@/components/ui/container";
import ProjectCard from "@/components/sections/ProjectCard";
import { projects } from "@/data/project";

export default function Projects() {
  return (
    <section id="projects" className="section section--base">
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            Things I have <em className="text-taupe-dark">built</em>
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              description={project.description}
              wordmark={project.wordmark ?? project.title}
              subtitle={project.subtitle ?? project.role}
              tags={project.tags}
              href={`/projects/${project.slug}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

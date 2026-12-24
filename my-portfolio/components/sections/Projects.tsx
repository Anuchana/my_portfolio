import ProjectCard from "@/components/sections/ProjectCard";
import { projects } from "@/data/project";

export default function Projects() {
  const featured = projects.slice(0, 2);
  const rest = projects.slice(2);

  return (
    <section
      id="projects"
      style={{
        padding: "96px 24px",
        background: "#EAE9E5",
        scrollMarginTop: 96,
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <h2
          style={{
            margin: "0 0 48px",
            textAlign: "center",
            fontSize: "clamp(40px, 6vw, 56px)",
            fontWeight: 500,
            letterSpacing: "-0.04em",
            color: "#261C16",
          }}
        >
          Selected{" "}
          <em
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontWeight: 400,
              fontSize: "1.12em",
              color: "#5A4335",
            }}
          >
            projects
          </em>
        </h2>

        {/* First row: 2 cards side by side */}
        <div
          style={{
            display: "grid",
            gap: 28,
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          }}
        >
          {featured.map((p) => (
            <ProjectCard
              key={p.slug}
              layout="vertical"
              title={p.title}
              description={p.description}
              image={p.image}
              shots={p.screenshots}
              year={p.year}
              tags={p.tags}
              href={`/projects/${p.slug}`}
            />
          ))}
        </div>

        {/* Remaining projects: left image, right description */}
        {rest.length > 0 && (
          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {rest.map((p) => (
              <ProjectCard
                key={p.slug}
                layout="horizontal"
                title={p.title}
                description={p.description}
                image={p.image}
                shots={p.screenshots}
                year={p.year}
                tags={p.tags}
                href={`/projects/${p.slug}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

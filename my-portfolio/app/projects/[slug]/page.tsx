import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import { projects } from "@/data/project";
import { siteName } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const path = `/projects/${project.slug}`;
  const image = {
    url: project.image,
    alt: `Screenshot of ${project.title}`,
  };

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName,
      title: project.title,
      description: project.description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default function ProjectPage({ params }: Props) {
  return (
    <main id="main-content" className="cs">
      <div className="cs-wrap">
        <Link className="cs-back" href="/#projects">
          ← Back to projects
        </Link>
        {/* `params` is URL data: read it inside Suspense so the static shell
            (page frame + back link + skeleton) can be shared across links. */}
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}

function ProjectSkeleton() {
  return (
    <div className="cs-body" aria-hidden="true">
      <div className="cs-skel-header">
        <span className="cs-skel cs-skel-title" />
        <span className="cs-skel cs-skel-line" />
        <span className="cs-skel cs-skel-line cs-skel-short" />
      </div>
      <span className="cs-skel cs-skel-cover" />
    </div>
  );
}

async function ProjectDetails({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];
  const facts = (
    [
      ["My role", project.role],
      ["Stack", project.tags.join(", ")],
      ["Team", project.team],
      ["Year", project.year],
    ] as const
  ).flatMap(([label, value]) => (value ? [[label, value] as const] : []));

  return (
    <div className="cs-body">
      <header>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        {(project.live || project.github) && (
          <div className="cs-actions">
            {project.live && (
              <LiquidMetalButton
                label="Live demo"
                href={project.live}
                external
                size="md"
                showArrow
              />
            )}
            {project.github && (
              <a
                className="cs-gh"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </header>

      <Image
        className="cs-shot"
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={538}
        height={302}
        sizes="(max-width: 1088px) calc(100vw - 48px), 1040px"
        priority
      />

      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-label="Project screenshots">
          <h2>Screenshots</h2>
          <div className="cs-shots">
            {project.screenshots.slice(0, 4).map((shot) => (
              <figure key={shot.src} className="cs-shot-card">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={358}
                  height={169}
                  sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1088px) calc(50vw - 34px), 510px"
                />
                {shot.caption && <figcaption>{shot.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {facts.length > 0 && (
        <dl className="cs-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.problem && (
        <section className="cs-text">
          <h2>The problem</h2>
          <p>{project.problem}</p>
        </section>
      )}

      {project.features && project.features.length > 0 && (
        <section className="cs-text">
          <h2>What I built</h2>
          <div className="cs-features">
            {project.features.map((feature) => (
              <div key={feature.title}>
                {feature.image && (
                  <Image
                    src={feature.image}
                    alt=""
                    width={800}
                    height={600}
                    sizes="(max-width: 600px) calc(100vw - 48px), (max-width: 1088px) calc(50vw - 40px), 320px"
                  />
                )}
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.architecture && project.architecture.length > 0 && (
        <section>
          <h2>How it works</h2>
          <ol className="cs-flow">
            {project.architecture.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {project.challenge && (
        <section className="cs-text">
          <h2>A challenge I solved</h2>
          <p>{project.challenge}</p>
        </section>
      )}

      {project.learned && (
        <section className="cs-text">
          <h2>What I learned</h2>
          <p>{project.learned}</p>
        </section>
      )}

      {projects.length > 1 && nextProject && (
        <Link className="cs-next" href={`/projects/${nextProject.slug}`}>
          <span>Next project: {nextProject.title}</span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

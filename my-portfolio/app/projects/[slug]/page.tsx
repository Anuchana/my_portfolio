import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import { projects } from "@/data/project";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? { title: project.title, description: project.description }
    : {};
}

export default function ProjectPage({ params }: Props) {
  return (
    <main id="main-content" className="cs">
      <style>{css}</style>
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

const css = `
.cs{min-height:100vh;background:var(--bg,#EAE9E5);color:var(--text,#161614);padding:128px 24px 96px;
  font-family:var(--font-body,'Geist',Arial,sans-serif)}
.cs *{box-sizing:border-box}
.cs h1,.cs h2,.cs h3,.cs p,.cs dl,.cs dd,.cs ol,.cs figure{margin:0;padding:0}
.cs a{color:var(--text,#161614)}
.cs-wrap{max-width:1040px;margin:0 auto;display:flex;flex-direction:column;gap:20px}
.cs-body{display:flex;flex-direction:column;gap:80px}
.cs header{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}
.cs-back{align-self:flex-start;min-height:44px;display:inline-flex;align-items:center;text-decoration:none;font-weight:500;color:var(--text-muted,#55554F)}
.cs-back:hover{color:var(--text,#161614)}
.cs h1{font-size:clamp(44px,8vw,80px);font-weight:500;letter-spacing:-.04em;line-height:1.02}
.cs p{font-size:18px;line-height:1.7;color:var(--text-muted,#55554F)}
.cs-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;font-weight:500}
.cs-gh{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 8px;font-weight:500;text-decoration:none}
.cs-gh:hover{text-decoration:underline;text-underline-offset:4px}
.cs-shot{width:100%;height:auto;border-radius:32px;display:block;background:var(--surface-muted,#DDD8CF)}
.cs-shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.cs-shot-card img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:20px;display:block;background:var(--surface-muted,#DDD8CF)}
.cs-shot-card figcaption{margin-top:8px;font-size:14px;color:var(--text-muted,#55554F)}
.cs-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px;padding:28px 32px;border-radius:24px;background:var(--surface,#F4F4EF);border:1px solid var(--border,#DBD9D2)}
.cs dt{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--taupe-dark,#6B5B47);margin-bottom:6px}
.cs dd{font-weight:500;color:var(--text,#161614)}
.cs h2{font-family:var(--font-serif,'Instrument Serif',serif);font-style:italic;font-weight:400;font-size:clamp(32px,4vw,38px);line-height:1.1;text-align:center;margin-bottom:24px}
.cs h3{font-size:18px;font-weight:600;letter-spacing:-.01em;margin-bottom:6px}
.cs-text{width:100%;max-width:700px;margin:0 auto}
.cs-features{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}
.cs-features img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:24px;margin-bottom:12px;background:var(--surface-muted,#DDD8CF)}
.cs-flow{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px}
.cs-flow li{display:flex;align-items:center;gap:16px;padding:24px 32px;border-radius:20px;background:var(--surface,#F4F4EF);border:1px solid var(--border,#DBD9D2);font-weight:500}
.cs-next{display:flex;justify-content:space-between;gap:16px;min-height:44px;padding:32px 0;border-top:2px dashed var(--taupe-light,#C4B7A4);font-size:24px;font-weight:500;text-decoration:none;transition:color .2s}
.cs-next:hover{color:var(--taupe-dark,#6B5B47)}
.cs a:focus-visible,.cs button:focus-visible{outline:2px solid var(--text,#161614);outline-offset:4px}
.cs-skel{display:block;border-radius:999px;background:var(--surface-muted,#DDD8CF);animation:cs-pulse 1.4s ease-in-out infinite}
.cs-skel-header{display:flex;flex-direction:column;align-items:center;gap:18px}
.cs-skel-title{width:min(80%,560px);height:clamp(44px,8vw,80px);border-radius:24px}
.cs-skel-line{width:min(90%,620px);height:18px}
.cs-skel-short{width:min(65%,430px)}
.cs-skel-cover{width:100%;aspect-ratio:538/302;border-radius:32px}
@keyframes cs-pulse{50%{opacity:.55}}
@media (max-width:700px){
  .cs{padding:112px 20px 72px}
  .cs-body{gap:56px}
  .cs-shots{grid-template-columns:1fr}
  .cs-next{font-size:20px}
}
@media (prefers-reduced-motion:reduce){
  .cs-next{transition:none}
  .cs-skel{animation:none}
}
`;

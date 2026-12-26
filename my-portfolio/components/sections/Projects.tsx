"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Container from "@/components/ui/container";
import ProjectCard from "@/components/sections/ProjectCard";
import { projects } from "@/data/project";

// Load the modal only when a project is opened.
const ProjectModal = dynamic(
  () => import("@/components/sections/ProjectModal"),
  { ssr: false }
);

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const selected = projects.find((p) => p.slug === openSlug);

  const open = (slug: string) => {
    // lets the browser's Back button close the popup
    window.history.pushState({ ...window.history.state, projectOpen: true }, "");
    setOpenSlug(slug);
  };

  const close = () => {
    if (window.history.state?.projectOpen) window.history.back();
    else setOpenSlug(null);
  };

  useEffect(() => {
    const onBack = () => setOpenSlug(null);
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const triggerPoint = window.innerHeight / 2;
      const scrolledPast = triggerPoint - rect.top;
      const progress = Math.max(0, Math.min(1, scrolledPast / rect.height));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="projects" className="section section--base">
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            Things I have <em className="text-taupe-dark">built</em>
          </h2>
        </header>

        <div ref={containerRef} className="relative mx-auto w-full max-w-5xl">
          {/* Background line */}
          <div className="absolute bottom-0 left-3 top-0 w-[1.5px] -translate-x-1/2 bg-[#D6CCC2] sm:left-4" />

          {/* Animated foreground line (draws on scroll) */}
          <div
            className="absolute left-3 top-0 z-0 w-[1.5px] -translate-x-1/2 bg-[#4A3B32] transition-all duration-100 ease-out sm:left-4"
            style={{ height: `${scrollProgress * 100}%` }}
          />

          <div className="relative z-10 flex flex-col gap-16 sm:gap-24">
            {projects.map((project, index) => {
              const itemThreshold = index / (projects.length - 1 || 1);
              const isActive = scrollProgress >= itemThreshold - 0.1;

              return (
                <div
                  key={project.slug}
                  className="relative flex w-full items-start pl-9 sm:pl-12"
                >
                  {/* Milestone dot */}
                  <div
                    className={`absolute left-3 top-5 z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 transition-all duration-500 sm:left-4 ${
                      isActive
                        ? "scale-125 border-[#4A3B32] bg-[#FAF7F2]"
                        : "scale-100 border-[#C5B8AC] bg-[#C5B8AC]"
                    }`}
                  />

                  {/* Scroll-reveal card wrapper */}
                  <div
                    className={`w-full transition-all duration-700 ease-out ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-40"
                    }`}
                  >
                    <ProjectCard
                      title={project.title}
                      description={project.description}
                      image={project.image}
                      wordmark={project.wordmark}
                      tags={project.tags}
                      link={project.live ?? project.github}
                      linkLabel={
                        project.live
                          ? "Live demo"
                          : project.github
                            ? "View source"
                            : "Visit"
                      }
                      onOpen={() => open(project.slug)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>

      {selected && (
        <ProjectModal key={selected.slug} project={selected} onClose={close} />
      )}
    </section>
  );
}

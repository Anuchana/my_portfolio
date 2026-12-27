"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FlowButton } from "@/components/ui/flow-button";
import type { ProjectItem, ProjectScreenshot } from "@/data/project";

const labelCls =
  "text-[11px] font-mono uppercase tracking-[0.16em] text-[#6B5A4E]";
const arrowCls =
  "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#4A3B32] bg-[#FDFBF7] text-lg text-[#2C211B] shadow-sm transition-colors hover:bg-[#4A3B32] hover:text-[#FAF7F2]";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#4A3B32]">
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#4A3B32]"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);

  const [name] = project.title.split(" – ");
  const shots: ProjectScreenshot[] = project.screenshots.length
    ? project.screenshots
    : project.image
      ? [{ src: project.image, alt: project.title }]
      : [];

  const move = (step: number) =>
    setSlide((i) => (i + step + shots.length) % shots.length);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  const overviewText = project.fullDescription || project.description;
  const keyFeatures = project.keyFeatures;
  const challenges = project.challenges;
  const contributions = project.contributions;

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-modal-title"
      className="m-auto flex max-h-[92dvh] w-[min(960px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#4A3B32] bg-[#FDFBF7] p-0 text-[#2C211B] shadow-2xl backdrop:bg-[#2C211B]/55 backdrop:backdrop-blur-[2px]"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onKeyDown={(e) => {
        if (shots.length < 2) return;
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      {/* Top Bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#D6CCC2] bg-[#F5EFE6] px-5 py-3.5 sm:px-7">
        <div className="min-w-0">
          {project.role && <p className={labelCls}>{project.role}</p>}
          <h2
            id="project-modal-title"
            className="truncate text-lg font-semibold tracking-tight text-[#2C211B] sm:text-xl"
          >
            {name}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#C5B8AC] bg-[#FDFBF7] text-sm text-[#4A3B32] transition-colors hover:border-[#4A3B32] hover:bg-[#4A3B32] hover:text-[#FAF7F2]"
        >
          ✕
        </button>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-7 sm:px-9 sm:py-8">
        <div className="flex flex-col gap-7">
          {shots.length > 0 && (
            <div>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#D6CCC2] bg-[#EFE9DF]">
                <Image
                  src={shots[slide].src}
                  alt={shots[slide].alt ?? `${name} screenshot ${slide + 1}`}
                  fill
                  sizes="(max-width: 960px) 100vw, 888px"
                  className="object-contain"
                />
                {shots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      aria-label="Previous screenshot"
                      className={`${arrowCls} left-3`}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      aria-label="Next screenshot"
                      className={`${arrowCls} right-3`}
                    >
                      ›
                    </button>
                  </>
                )}
              </div>
              {shots.length > 1 && (
                <div className="mt-2 flex items-center justify-between text-xs text-[#6B5A4E]">
                  <span>{shots[slide].caption ?? ""}</span>
                  <span>
                    {slide + 1} / {shots.length}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* OVERVIEW */}
          <section className="border-b border-[#D6CCC2] pb-7">
            <h3 className={`${labelCls} mb-3`}>Overview</h3>
            <p className="text-[15.5px] leading-[1.7] text-[#4A3B32]">
              {overviewText}
            </p>
          </section>
                    {/* TECH STACK */}
          {project.tags.length > 0 && (
            <section>
              <h3 className={`${labelCls} mb-2.5`}>Technologies Used</h3>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <li
                    key={`${tag}-${i}`}
                    className="rounded-full border border-[#D6CCC2] bg-[#F5EFE6] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#4A3B32]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
          )}


          {/* KEY FEATURES */}
          {keyFeatures.length > 0 && (
            <section className="border-b border-[#D6CCC2] pb-7">
              <h3 className={`${labelCls} mb-3.5`}>Key Features</h3>
              <BulletList items={keyFeatures} />
            </section>
          )}

          {/* My Contributions */}
          {contributions.length > 0 && (
            <section className="border-b border-[#D6CCC2] pb-7">
              <h3 className={`${labelCls} mb-3.5`}>My Contributions</h3>
              <BulletList items={contributions} />
            </section>
          )}

          {/* CHALLENGES */}
          {challenges.length > 0 && (
            <section className="rounded-2xl border border-[#D6CCC2] bg-[#F5EFE6] p-5 sm:p-6">
              <h3 className={`${labelCls} mb-3.5`}>Challenges</h3>
              <BulletList items={challenges} />
            </section>
          )}

          {/* WHAT I LEARNED */}
          {project.whatILearned.length > 0 && (
            <section className="rounded-2xl border border-[#D6CCC2] bg-[#F5EFE6] p-5 sm:p-6">
              <h3 className={`${labelCls} mb-2.5`}>What I Learned</h3>
              <BulletList items={project.whatILearned} />
            </section>
          )}
        </div>
      </div>

      {/* Pinned Footer Actions */}
      {(project.live || project.github) && (
        <footer
          className={`grid shrink-0 grid-cols-1 gap-3 border-t border-[#D6CCC2] bg-[#FDFBF7] px-6 py-4 sm:px-9 ${
            project.live && project.github ? "sm:grid-cols-2" : "sm:grid-cols-1"
          }`}
        >
          {project.live && (
            <FlowButton
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              text="Live Demo"
              className="w-full justify-center"
            />
          )}
          {project.github && (
            <FlowButton
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              text="View Source"
              className="w-full justify-center"
            />
          )}
        </footer>
      )}
    </dialog>
  );
}

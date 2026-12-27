"use client";

import { useState } from "react";
import Image from "next/image";
import { FlowButton } from "@/components/ui/flow-button";

type ProjectCardProps = {
  title: string;
  /** Project kind shown as a badge, e.g. "Semester", "Client", or "Private". */
  kind?: string;
  description: string;
  image?: string;
  /** Shown on the cover when there is no image. */
  wordmark?: string;
  tags?: string[];
  /** Live demo or GitHub URL opened by the Visit button. */
  link?: string;
  /** Label for the primary link button. */
  linkLabel?: string;
  onOpen: () => void;
};

const MAX_TAGS = 6;

export default function ProjectCard({
  title,
  kind,
  description,
  image,
  wordmark,
  tags = [],
  link,
  linkLabel = "Visit",
  onOpen,
}: ProjectCardProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image) && !failed;
  const extra = tags.length - MAX_TAGS;

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-[#B8AEA3] bg-[#FDFBF7] shadow-sm transition-[color,box-shadow] hover:border-[#4A3B32] hover:shadow-xl sm:flex-row">
      {/* Full-card button so the whole card opens the modal without an invalid
          role on the article (and without nesting the Visit link inside a button). */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View details for ${title}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#161614]"
      />

      {/* Left screenshot panel with inset rounded frame */}
      <div className="shrink-0 bg-[#E7E0D6] p-4 sm:w-[52%] sm:p-4">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#DED6CA]">
          {showImage ? (
            <Image
              src={image!}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, 520px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center">
              <p className="font-[var(--font-serif)] text-2xl italic text-[#4A3B32]">
                {wordmark ?? title}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right content panel */}
      <div className="flex w-full flex-col justify-between bg-[#FDFBF7] p-5 sm:w-[48%] sm:px-7 sm:py-5">
        <div>
          {kind && (
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B5B47]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#6B5B47]"
              />
              {kind} Project
            </p>
          )}
          <h3 className="text-xl font-bold leading-[1.2] tracking-tight text-[#2C211B]">
            {title}
          </h3>

          <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B5A4E] sm:text-sm">
            {description}
          </p>

          {tags.length > 0 && (
            <ul aria-label="Stack" className="mt-3 flex flex-wrap gap-2">
              {tags.slice(0, MAX_TAGS).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#D6CCC2] bg-[#F5EFE6] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#4A3B32]"
                >
                  {tag}
                </li>
              ))}
              {extra > 0 && (
                <li className="rounded-full border border-[#C4B7A4] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#6B5B47]">
                  +{extra} more
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="relative z-20 mt-4">
          {link ? (
            <FlowButton
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              text={linkLabel}
              onClick={(e) => e.stopPropagation()}
              className="w-full justify-center border-transparent bg-[#2C211B] py-2 text-[#FAF7F2]"
            />
          ) : (
            <FlowButton
              text="Visit"
              onClick={(e) => {
                e.stopPropagation();
                onOpen();
              }}
              className="w-full justify-center border-transparent bg-[#2C211B] py-2 text-[#FAF7F2]"
            />
          )}
        </div>
      </div>
    </article>
  );
}

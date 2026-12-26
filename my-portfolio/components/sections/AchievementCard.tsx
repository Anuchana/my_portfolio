"use client";

import { useState } from "react";
import Image from "next/image";
import type { HonorItem } from "@/data/honors";

export default function AchievementCard({ item }: { item: HonorItem }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(item.image) && !failed;

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-[#B8AEA3] bg-[#FDFBF7] shadow-sm sm:flex-row">
      {/* Left image panel with inset rounded frame */}
      <div className="shrink-0 bg-[#E7E0D6] p-4 sm:w-[52%]">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#DED6CA]">
          {showImage ? (
            <Image
              src={item.image!}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center">
              <p className="font-[var(--font-serif)] text-2xl italic text-[#4A3B32]">
                {item.title}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right content panel */}
      <div className="flex w-full flex-col justify-between bg-[#FDFBF7] p-5 sm:w-[48%] sm:px-7 sm:py-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-bold leading-[1.2] tracking-tight text-[#2C211B]">
              {item.title}
            </h3>
            <span className="shrink-0 pt-0.5 font-[var(--font-serif)] text-lg italic leading-none text-[#6B5B47]">
              {item.period}
            </span>
          </div>

          <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B5A4E] sm:text-sm">
            {item.summary}
          </p>
        </div>

        {item.issuer && (
          <p className="mt-4 text-xs font-medium text-[#6B5B47]">
            {item.issuer}
          </p>
        )}
      </div>
    </article>
  );
}

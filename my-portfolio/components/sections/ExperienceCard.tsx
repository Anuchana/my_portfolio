"use client";

import { useState } from "react";
import Image from "next/image";
import type { ExperienceItem } from "@/data/experiences";

export default function ExperienceCard({ item }: { item: ExperienceItem }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(item.logo) && !failed;
  const orgShort = item.organization.split(" · ")[0];

  return (
    <li className="overflow-hidden rounded-3xl border border-[#D6CCC2] bg-[#FDFBF7] shadow-sm">
      <div className="relative aspect-[3/2] w-full bg-[#DED6CA]">
        {showImage ? (
          <Image
            src={item.logo!}
            alt={item.role}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center">
            <p className="text-base font-medium text-[#2C211B] sm:text-lg">
              {orgShort} photo or logo
            </p>
          </div>
        )}
      </div>

      <div className="p-6 sm:p-7">
        <p className="font-[var(--font-serif)] text-lg italic leading-none text-[#6B5B47]">
          {item.period}
        </p>
        <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#161614]">
          {item.role}
        </h3>
        <p className="mt-3 text-[15px] font-medium text-[#2C211B]">
          {item.organization}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-[#55554f]">
          {item.summary}
        </p>
      </div>
    </li>
  );
}

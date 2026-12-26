"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CertificationEntry } from "@/data/academic";

export default function CertificationCard({
  cert,
}: {
  cert: CertificationEntry;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(cert.logo) && !failed;

  return (
    <article className="flex flex-1 basis-[320px] flex-col overflow-hidden rounded-3xl border border-[#cfc6b8] bg-[#fcfbf8]">
      <div className="bg-[#dcd7cd] p-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#f4f1ea]">
          {showImage ? (
            <Image
              src={cert.logo!}
              alt={cert.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
              className="object-contain"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-[#5f5249]">
              {cert.placeholderLabel} certificate
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-[#2b221d]">
            {cert.issuer}
          </span>
          <span className="font-[var(--font-serif)] text-xl italic leading-none text-[#6b5b48]">
            {cert.year}
          </span>
        </div>

        <h4 className="flex-1 text-[19px] font-semibold leading-[1.4] text-[#161614]">
          {cert.title}
        </h4>

        {cert.credentialId && (
          <span className="text-[13px] text-[#5f5249] [overflow-wrap:anywhere]">
            ID: {cert.credentialId}
          </span>
        )}

        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-full border border-[#2b221d] px-5 text-sm font-medium text-[#2b221d] transition-colors hover:bg-[#2b221d] hover:text-[#fcfbf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b221d]"
          >
            View credential
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

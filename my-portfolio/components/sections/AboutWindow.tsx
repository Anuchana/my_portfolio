"use client";
import Image from "next/image";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";


import { useEffect, useRef, useState } from "react";
import { aboutMe } from "@/data/aboutme";

type Props = {
  photo?: string;
  resumeHref?: string;
};

export default function AboutWindow({
  photo = aboutMe.photo.src,
  resumeHref = aboutMe.resumeHref,
}: Props) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="aw" data-reveal>
      <div className="aw-inner">
        <div ref={windowRef} className="aw-frame" data-open={open}>
          <div className="aw-bezel">
            <div className="aw-glass">
              <Image
                className="aw-photo"
                src={photo}
                alt={aboutMe.photo.alt}
                fill
                sizes="(max-width: 360px) calc(100vw - 120px), (max-width: 767px) 240px, 300px"
              />
              <div className="aw-shade" aria-hidden="true">
                <span className="aw-handle" />
              </div>
            </div>
          </div>
        </div>

        <div className="aw-text">
          <p className="aw-label">{aboutMe.label}</p>
          <h2 className="aw-title">
            {aboutMe.headingPrefix}
            <em>{aboutMe.headingEmphasis}</em>
          </h2>
          {aboutMe.paragraphs.map((paragraph, index) => (
            <p key={index} className="aw-body">
              {paragraph}
            </p>
          ))}
          <div className="aw-actions">
            <LiquidMetalButton
              label={aboutMe.ctaLabel}
              href={resumeHref}
              size="lg"
              download
            />
            <a className="aw-link" href={aboutMe.secondaryLink.href}>
              {aboutMe.secondaryLink.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

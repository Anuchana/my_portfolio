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
    <section id="about" className="aw">
      <style>{css}</style>
      <div className="aw-inner">
        <div ref={windowRef} className="aw-frame" data-open={open}>
          <div className="aw-bezel">
            <div className="aw-glass">
              <Image
                className="aw-photo"
                src={photo}
                alt={aboutMe.photo.alt}
                fill
                sizes="(max-width: 767px) 320px, 380px"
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

const css = `
.aw{background:var(--bg-deep,#E4DFD6);color:var(--text,#161614);padding:96px 24px;scroll-margin-top:96px;
  font-family:'Geist','Helvetica Neue',Arial,sans-serif}
.aw *{box-sizing:border-box}
.aw-inner{max-width:1040px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:96px}

.aw-frame{width:100%;max-width:380px;padding:26px;border-radius:190px;background:#F4F4EF;
  box-shadow:0 30px 60px rgba(40,36,30,.18),inset 0 0 0 1px #DBD9D2}
.aw-bezel{padding:14px;border-radius:166px;background:#DDD8CF;box-shadow:inset 0 4px 14px rgba(40,36,30,.22)}
.aw-glass{position:relative;overflow:hidden;aspect-ratio:3/4;border-radius:152px;background:#D5D3CE;isolation:isolate}
.aw-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.12);
  transition:transform 2s cubic-bezier(.2,.7,.2,1)}
.aw-shade{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:14px;
  background:repeating-linear-gradient(#E9E4DA 0 22px,#E2DCD0 22px 23px);border-bottom:2px solid #C4B7A4;
  transition:transform 1.6s cubic-bezier(.65,0,.25,1) .2s}
.aw-handle{width:56px;height:8px;border-radius:8px;background:#9C8769}
.aw-frame[data-open="true"] .aw-shade{transform:translateY(-95%)}
.aw-frame[data-open="true"] .aw-photo{transform:scale(1)}

.aw-text{flex:1 1 340px;max-width:520px;display:flex;flex-direction:column;align-items:flex-start;gap:24px}
.aw-text p,.aw-text h2{margin:0}
.aw-label{font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#6B5B47}
.aw-title{font-size:clamp(40px,6vw,56px);font-weight:500;letter-spacing:-.04em;line-height:1.05}
.aw-title em{font-family:'Instrument Serif','Times New Roman',serif;font-weight:400;letter-spacing:-.01em;font-size:1.12em}
.aw-body{font-size:18px;line-height:1.65;color:#55554F}
.aw-actions{display:flex;flex-wrap:wrap;align-items:center;gap:24px}
.aw-button{display:inline-flex;align-items:center;height:48px;padding:0 28px;border-radius:999px;
  background:#161614;color:#F4F4EF;font-size:15px;font-weight:500;text-decoration:none}
.aw-link{display:inline-flex;align-items:center;min-height:44px;color:#161614;font-size:15px;font-weight:500}
.aw a:focus-visible{outline:2px solid #161614;outline-offset:4px}

@media (max-width:767px){
  .aw{padding:72px 20px}
  .aw-inner{flex-direction:column;gap:48px}
  .aw-frame{max-width:320px}
  .aw-text{flex:none;align-items:center;text-align:center}
  .aw-actions{justify-content:center}
}
@media (prefers-reduced-motion:reduce){
  .aw-shade,.aw-photo{transition:none}
  /* Show the window already open: no scroll-triggered animation */
  .aw-shade{transform:translateY(-95%)}
  .aw-photo{transform:scale(1)}
}
`;

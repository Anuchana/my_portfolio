"use client";

import * as React from "react";
import Link from "next/link";

export type CardShot = {
  src: string;
  alt?: string;
};

export type ProjectCardProps = {
  title: string;
  description: string;
  image?: string;
  shots?: CardShot[];
  /** Italic serif wordmark inside the bottom-left of the media box (e.g. "MedSync"). */
  wordmark?: string;
  /** Subtitle directly below the wordmark (e.g. "Clinic Operations & Patient Management"). */
  subtitle?: string;
  year?: number | string;
  tags?: string[];
  href?: string;
  layout?: "vertical" | "horizontal";
};

export default function ProjectCard({
  title,
  description,
  image,
  shots,
  wordmark,
  subtitle,
  tags = [],
  href,
  layout = "vertical",
}: ProjectCardProps) {
  const gallery = React.useMemo(() => {
    if (shots && shots.length > 0) return shots.slice(0, 4);
    if (image) return [{ src: image }];
    return [];
  }, [shots, image]);

  const activeShot = gallery[0];

  const card = (
    <article className={`mc ${layout === "horizontal" ? "mc--row" : ""}`}>
      <style href="medsync-card" precedence="default">
        {css}
      </style>

      <div className="mc-media">
        {activeShot && (
          <img
            src={activeShot.src}
            alt={activeShot.alt ?? `Screenshot of ${title}`}
            loading="lazy"
          />
        )}
        {(wordmark || subtitle) && (
          <div className="mc-overlay">
            {wordmark && <div className="mc-wordmark">{wordmark}</div>}
            {subtitle && <div className="mc-subtitle">{subtitle}</div>}
          </div>
        )}
      </div>

      <div className="mc-body">
        <h3 className="mc-title">{title}</h3>
        <p className="mc-desc">{description}</p>

        {tags.length > 0 && (
          <ul className="mc-tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="mc-link" aria-label={`Open ${title}`}>
        {card}
      </Link>
    );
  }

  return card;
}

const css = `
.mc-link{
  display:block;
  text-decoration:none;
  color:inherit;
}
.mc-link:focus-visible{
  outline:2px solid var(--text,#161614);
  outline-offset:4px;
  border-radius:36px;
}

.mc{
  display:flex;
  flex-direction:column;
  gap:24px;
  height:100%;
  padding:22px;
  border-radius:34px;
  background:#EFE9DE;
  border:1px solid rgba(22,22,20,.08);
  color:#1E1D1B;
  box-shadow:0 14px 34px -26px rgba(22,22,20,.22);
  transition:transform .3s ease,box-shadow .3s ease;
}
.mc *{box-sizing:border-box}
.mc-link:hover .mc{
  transform:translateY(-2px);
  box-shadow:0 20px 42px -26px rgba(22,22,20,.28);
}

.mc-media{
  position:relative;
  aspect-ratio:4/3.15;
  border-radius:26px;
  overflow:hidden;
  background:#DFD2BE;
}
.mc-media img{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  object-fit:cover;
  object-position:center;
  display:block;
}

.mc-overlay{
  position:relative;
  z-index:1;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
  height:100%;
  padding:28px;
  pointer-events:none;
}
.mc-wordmark{
  font-family:var(--font-serif,"Instrument Serif",Georgia,serif);
  font-style:italic;
  font-weight:400;
  font-size:clamp(36px,4vw,48px);
  line-height:1.02;
  letter-spacing:-.01em;
  color:#1C1B19;
}
.mc-subtitle{
  margin-top:8px;
  font-size:14px;
  line-height:1.4;
  color:#5A5650;
}

.mc-body{
  display:flex;
  flex-direction:column;
  flex:1;
  padding:0 6px 6px;
}

.mc-title{
  margin:0;
  font-size:clamp(22px,2vw,26px);
  font-weight:600;
  line-height:1.22;
  letter-spacing:-.025em;
  color:#1C1B19;
}

.mc-desc{
  margin:12px 0 0;
  font-size:15px;
  line-height:1.62;
  color:#66625C;
}

.mc-tags{
  display:flex;
  flex-wrap:wrap;
  gap:8px;
  list-style:none;
  margin:auto 0 0;
  padding:22px 0 0;
  border-top:1px solid rgba(22,22,20,.1);
}
.mc-tags li{
  padding:8px 15px;
  border-radius:999px;
  background:#E3D9C8;
  color:#2B2926;
  font-size:11px;
  font-weight:600;
  letter-spacing:.06em;
  text-transform:uppercase;
}

.mc--row{
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);
  gap:28px;
  align-items:stretch;
}
.mc--row .mc-media{
  aspect-ratio:16/10;
  height:100%;
  min-height:260px;
}
.mc--row .mc-body{
  justify-content:center;
  padding:10px 8px;
}
.mc--row .mc-tags{
  margin-top:22px;
}

@media (max-width:820px){
  .mc--row{
    grid-template-columns:1fr;
    gap:20px;
  }
  .mc--row .mc-media{
    aspect-ratio:4/3.15;
    min-height:0;
  }
}

@media (prefers-reduced-motion:reduce){
  .mc,.mc-link:hover .mc{transition:none;transform:none}
}
`;

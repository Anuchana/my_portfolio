"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// The particle engine is only fetched when its slot nears the viewport.
const ParticleTitle = dynamic(
  () => import("@/components/ui/particle-title").then((mod) => mod.ParticleTitle),
  { ssr: false },
);

type Props = {
  text: string;
  align?: "left" | "center";
  fontSize?: number;
  height?: number;
};

/**
 * Placeholder with the same box height as ParticleTitle, so the canvas code
 * never ships in the initial JS bundle and nothing shifts when it mounts.
 */
export default function DeferredParticleTitle({
  text,
  align = "center",
  fontSize = 38,
  height = 360,
}: Props) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setShow(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setShow(true);
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={slotRef} style={{ height }} className="relative w-full">
      {show ? (
        <ParticleTitle
          text={text}
          align={align}
          fontSize={fontSize}
          height={height}
        />
      ) : (
        <h2 className="sr-only">{text}</h2>
      )}
    </div>
  );
}

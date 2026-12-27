"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Opens the window shade once the About frame scrolls into view. */
export default function AboutFrame({ children }: { children: ReactNode }) {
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
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={windowRef} className="aw-frame" data-open={open}>
      {children}
    </div>
  );
}

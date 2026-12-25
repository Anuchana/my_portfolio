"use client";

import { useEffect, useRef, useState } from "react";

const INK = "currentColor"; // follows the text colour (--text)
const PAPER = "var(--bg-deep, #E4DFD6)"; // blends with the contact section background
const FACE = "#2b2722"; // face on the lit bulb
const ACCENT = "var(--taupe-dark, #6B5B47)"; // plug body uses the palette's taupe
const DURATION = 400;

const ease = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2; // gentle start and stop
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Pencil bulb that plugs itself in while `on` is true. */
export default function BulbPlug({ on }: { on: boolean }) {
  const [t, setT] = useState(0); // 0 = unplugged, 1 = plugged
  const tRef = useRef(0);

  useEffect(() => {
    const target = on ? 1 : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => {
        tRef.current = target;
        setT(target);
      });
      return () => cancelAnimationFrame(frame);
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const step = Math.max(0, now - last) / DURATION;
      last = now;
      const next = on ? Math.min(1, tRef.current + step) : Math.max(0, tRef.current - step);
      tRef.current = next;
      setT(next);
      if (next !== target) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [on]);

  const p = ease(clamp(t / 0.6)); // first 60%: plug goes in
  const u = ease(clamp((t - 0.55) / 0.45)); // then: light fades up
  const hop = on ? -Math.sin(u * Math.PI) * 8 : 0;
  const bx = 150; // bulb stands right beside the socket
  const hx = mix(440, 468, p); // hand holding the plug
  const hy = mix(292, 264, p);
  const sx = 274 + bx; // shoulder
  const sy = 232;
  const arm = `M${sx} ${sy} Q${(sx + hx) / 2 - 4} ${Math.max(sy, hy) + 30} ${hx} ${hy}`;
  const cable = `M${230 + bx} 302 C${210 + bx} 390 ${hx - 20} 400 ${hx - 6} ${hy + 3}`;

  return (
    <svg viewBox="240 45 320 355" aria-hidden="true" className="h-auto w-full">
      <defs>
        <filter id="lc-pencil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
        <radialGradient id="lc-glow">
          <stop offset="0" stopColor="#ffd66b" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd66b" stopOpacity="0" />
        </radialGradient>
        <pattern id="lc-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.6" opacity="0.55" />
        </pattern>
      </defs>

      <circle opacity={u} cx={230 + bx} cy="190" r="140" fill="url(#lc-glow)" />

      <g filter="url(#lc-pencil)" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* floor */}
        <path d="M290 390 H560 M300 395 H440" strokeWidth="1.8" />

        <g transform={`translate(0 ${hop})`}>
          {/* legs */}
          <path d={`M${216 + bx} 300 L${204 + bx} 388 h-20 M${244 + bx} 300 L${256 + bx} 388 h20`} strokeWidth="7" />
          <g transform={`translate(${bx} 0)`}>
            {/* free hand */}
            <path d={`M186 232 Q${mix(156, 150, u)} ${mix(250, 224, u)} ${mix(160, 144, u)} ${mix(292, 182, u)}`} strokeWidth="7" />
            <circle cx={mix(160, 144, u)} cy={mix(294, 180, u)} r="9" fill={PAPER} />
            {/* glass, base */}
            <path d="M202 264 C200 242 164 232 164 188 A66 66 0 0 1 296 188 C296 232 260 242 258 264 Z" fill={PAPER} />
            <path d="M202 264 C200 242 164 232 164 188 A66 66 0 0 1 296 188 C296 232 260 242 258 264 Z" fill="#ffd66b" fillOpacity={u} />
            <rect x="202" y="264" width="56" height="30" rx="6" fill="url(#lc-hatch)" />
            <path d="M203 274 L257 278 M203 284 L257 288 M216 294 Q230 310 244 294" />
            {/* filament and face */}
            <path d="M214 264 L208 160 L219 170 L230 156 L241 170 L252 160 L246 264" strokeWidth="1.6" opacity="0.45" />
            <path d="M214 196 v7 M246 196 v7" stroke={u > 0.5 ? FACE : INK} strokeWidth="6" />
            <path d={`M${mix(218, 210, u)} ${mix(226, 216, u)} Q230 ${mix(232, 244, u)} ${mix(242, 250, u)} ${mix(224, 216, u)}${u > 0.05 ? " Z" : ""}`} stroke={u > 0.5 ? FACE : INK} fill={u > 0.5 ? "#fff" : "none"} />
            <g opacity={u} stroke="#d98a0b">
              <path d="M140 188 H112 M320 188 H348 M160 120 L140 102 M300 120 L320 102 M230 98 V72" />
            </g>
          </g>
          {/* cable, arm, plug */}
          <path d={cable} strokeWidth="4" />
          <path d={cable} opacity={u} stroke="#f0a020" strokeWidth="5" />
          <path d={arm} strokeWidth="7" />
          <rect x={hx - 6} y={hy - 12} width="32" height="24" rx="5" fill={ACCENT} />
          <path d={`M${hx + 26} ${hy - 6} h16 M${hx + 26} ${hy + 6} h16`} strokeWidth="4" />
          <circle cx={hx} cy={hy} r="9" fill={PAPER} />
        </g>

        {/* socket (drawn last so the prongs slide in behind it) */}
        <rect x="500" y="240" width="44" height="50" rx="6" fill={PAPER} />
        <path d="M509 258 h9 M509 270 h9" strokeWidth="4" />
        <path d="M522 290 V390" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

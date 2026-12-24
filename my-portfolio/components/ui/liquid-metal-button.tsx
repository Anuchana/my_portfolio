"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { ArrowRight, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * LiquidMetalButton
 *
 * A pill button whose rim is a live liquid-metal shader, with a floating dark
 * face and a pressed ripple. Based on the supplied v0 component, adapted for
 * this codebase:
 * - renders a real link (`next/link` or `<a>`) when `href` is passed, so it can
 *   be used for navigation as well as actions;
 * - sizes with CSS instead of fixed pixel dimensions, so it adapts to phones
 *   and longer labels;
 * - tears the WebGL shader down on unmount, respects `prefers-reduced-motion`
 *   and falls back to a solid dark rim when WebGL is unavailable.
 */

const PROTOCOL_LINK = /^(https?:|mailto:|tel:)/i;
const NO_NEW_TAB = /^(mailto:|tel:)/i;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const SHADER_UNIFORMS = {
  u_repetition: 4,
  u_softness: 0.5,
  u_shiftRed: 0.3,
  u_shiftBlue: 0.3,
  u_distortion: 0,
  u_contour: 0,
  u_angle: 45,
  u_scale: 8,
  u_shape: 1,
  u_offsetX: 0.1,
  u_offsetY: -0.1,
};

const SPEED_IDLE = 0.6;
const SPEED_HOVER = 1;
const SPEED_CLICK = 2.4;
const RIPPLE_DURATION = 600;

export type LiquidMetalButtonSize = "sm" | "md" | "lg";
export type LiquidMetalButtonViewMode = "text" | "icon";

export type LiquidMetalButtonProps = {
  /** Button text. In icon mode it doubles as the accessible name. */
  label?: string;
  /** When set, renders a link instead of a button. */
  href?: string;
  /**
   * Render a plain anchor (auto for http(s), mailto and tel links) and open
   * file or external links in a new tab.
   */
  external?: boolean;
  download?: boolean | string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** "text" shows the label; "icon" shows the sparkle mark only. */
  viewMode?: LiquidMetalButtonViewMode;
  size?: LiquidMetalButtonSize;
  /** Show a trailing arrow after the label in text mode. */
  showArrow?: boolean;
  /** Native button type used when no `href` is provided. */
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};

type SizeClasses = {
  root: string;
  stage: string;
  gap: string;
  icon: string;
};

const TEXT_SIZES: Record<LiquidMetalButtonSize, SizeClasses> = {
  sm: { root: "text-sm", stage: "h-10 px-5", gap: "gap-1.5", icon: "size-3.5" },
  md: {
    root: "text-[15px]",
    stage: "h-11 px-6",
    gap: "gap-2",
    icon: "size-4",
  },
  lg: {
    root: "text-[15px] sm:text-base",
    stage: "h-12 px-7 sm:h-14 sm:px-9",
    gap: "gap-2 sm:gap-2.5",
    icon: "size-4",
  },
};

const ICON_SIZES: Record<LiquidMetalButtonSize, SizeClasses> = {
  sm: { root: "", stage: "size-10", gap: "", icon: "size-4" },
  md: { root: "", stage: "size-11", gap: "", icon: "size-4" },
  lg: { root: "", stage: "size-12 sm:size-14", gap: "", icon: "size-[18px]" },
};

const RIM_SHADOW =
  "0 0 0 1px rgba(0, 0, 0, 0.3), 0 36px 14px 0 rgba(0, 0, 0, 0.02), 0 20px 12px 0 rgba(0, 0, 0, 0.08), 0 9px 9px 0 rgba(0, 0, 0, 0.12), 0 2px 5px 0 rgba(0, 0, 0, 0.15)";

const RIM_SHADOW_HOVER =
  "0 0 0 1px rgba(0, 0, 0, 0.4), 0 12px 6px 0 rgba(0, 0, 0, 0.05), 0 8px 5px 0 rgba(0, 0, 0, 0.1), 0 4px 4px 0 rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.2)";

type Ripple = { x: number; y: number; id: number };

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
}

export function LiquidMetalButton({
  label = "Get Started",
  href,
  external = false,
  onClick,
  viewMode = "text",
  size = "md",
  showArrow = false,
  type = "button",
  disabled = false,
  className,
  style,
  "aria-label": ariaLabel,
}: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const shaderRef = useRef<HTMLSpanElement>(null);
  const shaderMountRef = useRef<ShaderMount | null>(null);
  const rippleIdRef = useRef(0);
  const timeoutIdsRef = useRef<Set<number>>(new Set());
  const isHoveredRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  // Mount the shader on the client and dispose of its WebGL context on unmount.
  useEffect(() => {
    const container = shaderRef.current;
    if (!container) return;

    let mount: ShaderMount | null = null;
    try {
      mount = new ShaderMount(
        container,
        liquidMetalFragmentShader,
        SHADER_UNIFORMS,
        undefined,
        reducedMotion ? 0 : SPEED_IDLE,
      );
      shaderMountRef.current = mount;
    } catch {
      // WebGL is unavailable: the solid dark rim behind the shader is the fallback.
    }

    return () => {
      mount?.dispose();
      if (shaderMountRef.current === mount) shaderMountRef.current = null;
    };
  }, [reducedMotion]);

  const scheduleTimeout = useCallback((callback: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timeoutIdsRef.current.delete(id);
      callback();
    }, delay);
    timeoutIdsRef.current.add(id);
  }, []);

  useEffect(() => {
    const timeouts = timeoutIdsRef.current;
    return () => {
      for (const id of timeouts) window.clearTimeout(id);
      timeouts.clear();
    };
  }, []);

  const setHovered = (hovered: boolean) => {
    isHoveredRef.current = hovered;
    setIsHovered(hovered);
    if (reducedMotion) return;
    shaderMountRef.current?.setSpeed(hovered ? SPEED_HOVER : SPEED_IDLE);
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (!reducedMotion) {
      const rect = event.currentTarget.getBoundingClientRect();
      // Keyboard activation reports detail 0 and no pointer position.
      const keyboardTriggered = event.detail === 0;
      const ripple: Ripple = {
        id: rippleIdRef.current++,
        x: keyboardTriggered ? rect.width / 2 : event.clientX - rect.left,
        y: keyboardTriggered ? rect.height / 2 : event.clientY - rect.top,
      };

      setRipples((previous) => [...previous, ripple]);
      scheduleTimeout(() => {
        setRipples((previous) =>
          previous.filter((item) => item.id !== ripple.id),
        );
      }, RIPPLE_DURATION);

      const mount = shaderMountRef.current;
      if (mount) {
        mount.setSpeed(SPEED_CLICK);
        scheduleTimeout(() => {
          shaderMountRef.current?.setSpeed(
            isHoveredRef.current ? SPEED_HOVER : SPEED_IDLE,
          );
        }, 300);
      }
    }

    onClick?.(event);
  };

  const isLink = typeof href === "string" && href.length > 0;
  const isAnchor = isLink && (external || PROTOCOL_LINK.test(href));
  const opensInNewTab = isLink && external && !NO_NEW_TAB.test(href);

  const accessibleLabel =
    viewMode === "icon"
      ? `${ariaLabel ?? label}${opensInNewTab ? " (opens in a new tab)" : ""}`
      : ariaLabel;

  const sizeClasses = viewMode === "icon" ? ICON_SIZES[size] : TEXT_SIZES[size];
  const rootClasses = cn(
    "group relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full font-sans font-medium tracking-[-0.01em] no-underline",
    "transition-[scale] duration-150 ease-out motion-safe:active:scale-[0.985] motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-[var(--sh-fg,var(--foreground))]",
    sizeClasses.root,
    disabled && "pointer-events-none opacity-60",
    className,
  );

  const content = (
    <span
      className={cn(
        "relative flex items-center justify-center",
        sizeClasses.stage,
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Shader rim: sits on the back plane, behind the dark face */}
      <span
        aria-hidden="true"
        className="absolute inset-0 z-10 rounded-full bg-[var(--text,#1c1b19)] transition-shadow duration-200 motion-reduce:transition-none"
        style={{
          transform: "translateZ(0px)",
          boxShadow: isHovered && !disabled ? RIM_SHADOW_HOVER : RIM_SHADOW,
        }}
      >
        <span
          ref={shaderRef}
          className="block size-full overflow-hidden rounded-full"
        />
      </span>

      {/* Dark pill face, floating just above the shader */}
      <span
        aria-hidden="true"
        className="absolute inset-0 z-20"
        style={{ transform: "translateZ(10px)", transformStyle: "preserve-3d" }}
      >
        <span className="absolute inset-[2px] rounded-full bg-[linear-gradient(180deg,#2b2926_0%,#191715_45%,#060606_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-1px_1px_rgba(0,0,0,0.6)]" />
      </span>

      {/* Label */}
      <span
        className={cn(
          "relative z-30 flex items-center justify-center text-[var(--on-dark,#f5f2ec)] [text-shadow:0_1px_2px_rgba(0,0,0,0.55)]",
          viewMode === "text" && sizeClasses.gap,
        )}
        style={{ transform: "translateZ(20px)" }}
      >
        {viewMode === "icon" ? (
          <Sparkles
            aria-hidden="true"
            strokeWidth={1.75}
            className={sizeClasses.icon}
          />
        ) : (
          <>
            {label}
            {showArrow ? (
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn(
                  "shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none",
                  sizeClasses.icon,
                )}
              />
            ) : null}
            {opensInNewTab ? (
              <span className="sr-only"> (opens in a new tab)</span>
            ) : null}
          </>
        )}
      </span>

      {/* Click ripples, clipped to the pill above every layer */}
      {ripples.length > 0 ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 overflow-hidden rounded-full"
          style={{ transform: "translateZ(25px)" }}
        >
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="pointer-events-none absolute size-5 rounded-full [animation:liquid-metal-ripple_600ms_ease-out_forwards] motion-reduce:hidden"
              style={{
                left: ripple.x,
                top: ripple.y,
                background:
                  "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)",
              }}
            />
          ))}
        </span>
      ) : null}
    </span>
  );

  const sharedProps = {
    className: rootClasses,
    style: {
      perspective: "1000px",
      perspectiveOrigin: "50% 50%",
      ...style,
    } satisfies CSSProperties,
    onClick: handleClick,
    onPointerEnter: () => setHovered(true),
    onPointerLeave: () => setHovered(false),
    onPointerCancel: () => setHovered(false),
    "aria-label": accessibleLabel,
  };

  if (isLink) {
    if (isAnchor) {
      return (
        <a
          href={href}
          {...sharedProps}
          {...(opensInNewTab
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} {...sharedProps}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} {...sharedProps}>
      {content}
    </button>
  );
}

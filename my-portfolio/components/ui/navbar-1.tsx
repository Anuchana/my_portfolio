"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

import { navigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nav-ink/80 focus-visible:ring-offset-2 focus-visible:ring-offset-nav-surface";

const SECTION_IDS = navigation.links
  .map((link) => link.href.split("#")[1])
  .filter((id): id is string => Boolean(id));

const DESKTOP_BREAKPOINT = "(min-width: 1024px)";

function BrandLink({
  onClick,
  className,
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${navigation.name}, home`}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2.5 text-nav-ink",
        FOCUS_RING,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-flame to-coral font-display text-[1.15rem] leading-none text-nav-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_3px_8px_-2px_rgba(124,90,56,0.45)] ring-1 ring-nav-ink/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:-rotate-6"
      >
        S
      </span>
      <span
        translate="no"
        className="font-display text-[1.5rem] leading-none tracking-[-0.01em]"
      >
        {navigation.name}
      </span>
    </Link>
  );
}

function ResumeLink({
  onClick,
  className,
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <a
      href={navigation.resume.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(
        "group inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-nav-ink px-5 text-sm font-medium text-nav-surface shadow-[0_8px_20px_-10px_rgba(21,21,20,0.6)] transition-[background-color,scale] duration-200 hover:bg-nav-ink/90 motion-safe:active:scale-[0.98]",
        FOCUS_RING,
        className,
      )}
    >
      {navigation.resume.label}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
      <span className="sr-only"> (PDF, opens in a new tab)</span>
    </a>
  );
}

export function Navbar1() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  // Close the mobile menu when the viewport grows past the desktop breakpoint.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_BREAKPOINT);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  // Highlight the nav link for the section currently crossing the top of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = 160;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current: HTMLElement | null = null;

      if (atBottom) {
        current = sections[sections.length - 1];
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= threshold) current = section;
        }
      }

      setActiveSection(current ? `#${current.id}` : null);
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  // While the mobile dialog is open: lock page scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const overlay = overlayRef.current;
      if (!overlay) return;

      const focusable = overlay.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !overlay.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] sm:pt-[max(1.5rem,env(safe-area-inset-top))]">
      <nav
        aria-label="Primary"
        className="nav-enter pointer-events-auto relative z-10 flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-nav-ink/[0.08] bg-nav-surface/90 py-2 pl-3 pr-2 text-nav-ink shadow-[0_18px_40px_-20px_rgba(28,25,23,0.45),0_2px_10px_rgba(28,25,23,0.06)] backdrop-blur-xl backdrop-saturate-150 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-2 lg:py-2.5 lg:pl-4 lg:pr-3"
      >
        <BrandLink
          className="justify-self-start"
          onClick={() => setActiveSection(null)}
        />

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navigation.links.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    FOCUS_RING,
                    isActive
                      ? "bg-gradient-to-r from-flame/80 to-coral/40 text-nav-ink"
                      : "text-nav-muted hover:bg-nav-ink/[0.055] hover:text-nav-ink",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden justify-self-end lg:block">
          <ResumeLink onClick={() => setActiveSection(null)} />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setIsOpen(true)}
          className={cn(
            "grid size-11 place-items-center rounded-full text-nav-ink transition-colors duration-200 hover:bg-nav-ink/[0.06] lg:hidden",
            FOCUS_RING,
          )}
        >
          <Menu aria-hidden="true" className="size-5" strokeWidth={2} />
        </button>
      </nav>

      <AnimatePresence
        onExitComplete={() =>
          menuButtonRef.current?.focus({ preventScroll: true })
        }
      >
        {isOpen && (
          <motion.div
            ref={overlayRef}
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="nav-overlay pointer-events-auto fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] lg:hidden"
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              shouldReduceMotion
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 300, damping: 32 }
            }
          >
            <div className="flex items-center justify-between">
              <BrandLink
                onClick={() => {
                  setActiveSection(null);
                  closeMenu();
                }}
              />
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenu}
                className="grid size-11 place-items-center rounded-full border border-nav-ink/10 bg-white/60 text-nav-ink transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nav-ink/80 focus-visible:ring-offset-2 focus-visible:ring-offset-nav-surface"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={2} />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="mt-10">
              <ul className="divide-y divide-nav-ink/10 border-y border-nav-ink/10">
                {navigation.links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                      delay: shouldReduceMotion ? 0 : 0.06 * index + 0.12,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => {
                        setActiveSection(link.href);
                        closeMenu();
                      }}
                      aria-current={
                        activeSection === link.href ? "location" : undefined
                      }
                      className={cn(
                        "group flex min-h-16 items-center justify-between gap-4 py-4 font-display text-[2rem] leading-none text-nav-ink transition-colors duration-200 hover:text-ember",
                        FOCUS_RING,
                      )}
                    >
                      {link.label}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-5 shrink-0 text-nav-ink/35 transition-[translate,color] duration-200 group-hover:text-ember motion-safe:group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-auto pt-10"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
                delay: shouldReduceMotion
                  ? 0
                  : 0.06 * navigation.links.length + 0.12,
              }}
            >
              <ResumeLink onClick={closeMenu} className="h-14 w-full text-base" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

import nameLogo from "@/components/ui/name.svg";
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
        "group inline-flex items-center rounded-full px-1 py-1 text-nav-ink",
        FOCUS_RING,
        className,
      )}
    >
      <span className="relative block h-7 w-[114px] overflow-hidden transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:h-8 lg:w-[130px]">
        <Image
          src={nameLogo}
          alt=""
          width={170}
          height={170}
          priority
          className="absolute left-[-22.15px] top-[-66.16px] h-[149px] w-[149px] max-w-none lg:left-[-25.27px] lg:top-[-75.48px] lg:h-[170px] lg:w-[170px]"
        />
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
  const pathname = usePathname();
  const currentSection = pathname.startsWith("/projects")
    ? "/#projects"
    : activeSection;
  const shouldReduceMotion = useReducedMotion() ?? false;
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollLockRef = useRef<number | null>(null);
  const scheduleUpdateRef = useRef<() => void>(() => {});

  const closeMenu = useCallback(() => setIsOpen(false), []);

  // Keep the clicked link active while the browser smooth-scrolls to it, so the
  // scroll-spy does not flicker through the sections passed on the way.
  const activateSection = useCallback((href: string) => {
    setActiveSection(href);
    if (scrollLockRef.current !== null) {
      window.clearTimeout(scrollLockRef.current);
    }
    // Fallback for browsers without `scrollend`; `scrollend` releases it sooner.
    scrollLockRef.current = window.setTimeout(() => {
      scrollLockRef.current = null;
      scheduleUpdateRef.current();
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollLockRef.current !== null) {
        window.clearTimeout(scrollLockRef.current);
      }
    };
  }, []);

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
    // Project detail pages have no home sections; currentSection handles them.
    if (pathname.startsWith("/projects")) return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
      .sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
    if (sections.length === 0) return;

    let frame = 0;
    let measureFrame = 0;
    let offsets: number[] = [];
    let disposed = false;

    // Document-relative section tops, measured only while layout is clean.
    const measure = () => {
      offsets = sections.map(
        (section) => section.getBoundingClientRect().top + window.scrollY,
      );
    };

    // Scroll-time update: arithmetic only, so no forced reflow.
    const update = () => {
      frame = 0;
      if (scrollLockRef.current !== null) return;
      const threshold = 160;
      const position = window.scrollY + threshold;
      let current: HTMLElement | null = null;

      for (let i = 0; i < sections.length; i++) {
        if (offsets[i] !== undefined && offsets[i] <= position) {
          current = sections[i];
        }
      }

      setActiveSection(current ? `/#${current.id}` : null);
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    const scheduleMeasure = () => {
      if (disposed || measureFrame !== 0) return;
      measureFrame = window.requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
        scheduleUpdate();
      });
    };
    const releaseScrollLock = () => {
      if (scrollLockRef.current === null) return;
      window.clearTimeout(scrollLockRef.current);
      scrollLockRef.current = null;
      scheduleUpdate();
    };

    scheduleUpdateRef.current = scheduleUpdate;
    scheduleMeasure();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("load", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure);
    const ro = new ResizeObserver(scheduleMeasure);
    if (document.body) ro.observe(document.body);
    window.addEventListener("scrollend", releaseScrollLock);
    return () => {
      disposed = true;
      ro.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      window.removeEventListener("scrollend", releaseScrollLock);
      scheduleUpdateRef.current = () => {};
      if (frame !== 0) window.cancelAnimationFrame(frame);
      if (measureFrame !== 0) window.cancelAnimationFrame(measureFrame);
    };
  }, [pathname]);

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
        className="nav-enter pointer-events-auto relative z-10 flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border border-white/60 bg-nav-surface/65 py-1.5 pl-5 pr-1.5 text-nav-ink shadow-[0_18px_40px_-20px_rgba(28,25,23,0.35),0_2px_10px_rgba(28,25,23,0.05),inset_0_1px_0_rgba(255,255,255,0.75)] ring-1 ring-nav-ink/[0.06] backdrop-blur-2xl backdrop-saturate-150 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-2 lg:py-2 lg:pl-7 lg:pr-2"
      >
        <BrandLink
          className="justify-self-start"
          onClick={() => setActiveSection(null)}
        />

        <ul className="hidden items-center gap-2 lg:flex">
          {navigation.links.map((link) => {
            const isActive = currentSection === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => activateSection(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-4 py-1.5 text-[15px] font-medium transition-colors duration-200",
                    FOCUS_RING,
                    isActive
                      ? "text-nav-ink"
                      : "text-nav-muted hover:bg-nav-ink/[0.055] hover:text-nav-ink",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-bg-footer/90 shadow-[0_8px_18px_-12px_rgba(21,21,20,0.65)] ring-1 ring-nav-ink/10 backdrop-blur-sm"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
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
            "grid size-10 place-items-center rounded-full text-nav-ink transition-colors duration-200 hover:bg-nav-ink/[0.06] lg:hidden",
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
                {navigation.links.map((link, index) => {
                  const isActive = currentSection === link.href;
                  return (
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
                        activateSection(link.href);
                        closeMenu();
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group flex min-h-16 items-center justify-between gap-4 py-4 font-display text-[2rem] leading-none transition-colors duration-200",
                        FOCUS_RING,
                        isActive
                          ? "text-taupe-dark"
                          : "text-nav-ink hover:text-ember",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-2 rounded-full bg-taupe-dark transition-opacity duration-200",
                            isActive ? "opacity-100" : "opacity-0",
                          )}
                        />
                        {link.label}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          "size-5 shrink-0 transition-[translate,color] duration-200 motion-safe:group-hover:translate-x-1",
                          isActive
                            ? "text-taupe-dark"
                            : "text-nav-ink/35 group-hover:text-ember",
                        )}
                      />
                    </Link>
                  </motion.li>
                  );
                })}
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

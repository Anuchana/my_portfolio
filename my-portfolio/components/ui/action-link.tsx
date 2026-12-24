import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type ActionLinkVariant = "primary" | "text";

export type ActionLinkProps = {
  /** Visible link text. */
  label: string;
  href: string;
  variant?: ActionLinkVariant;
  /**
   * Render a plain anchor instead of next/link. Links with an http(s),
   * mailto or tel protocol use an anchor automatically. External links and
   * files (such as a PDF resume) open in a new tab.
   */
  external?: boolean;
  className?: string;
};

const BASE =
  "group inline-flex items-center font-medium tracking-[-0.01em] no-underline transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sh-fg,var(--foreground))] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--sh-bg,var(--background))] motion-safe:hover:-translate-y-px motion-reduce:transition-none";

const VARIANTS: Record<ActionLinkVariant, string> = {
  primary:
    "h-12 gap-2 rounded-full bg-[var(--sh-fg,var(--foreground))] px-7 text-[15px] text-[var(--sh-bg,var(--background))] sm:h-14 sm:gap-2.5 sm:px-9 sm:text-base",
  text: "gap-2 border-b py-1 text-[14.5px] text-current",
};

const PROTOCOL_LINK = /^(https?:|mailto:|tel:)/i;
const NO_NEW_TAB = /^(mailto:|tel:)/i;

export function ActionLink({
  label,
  href,
  variant = "primary",
  external = false,
  className,
}: ActionLinkProps) {
  const isAnchor = external || PROTOCOL_LINK.test(href);
  const opensInNewTab = external && !NO_NEW_TAB.test(href);

  const classes = cn(BASE, VARIANTS[variant], className);
  const style: CSSProperties | undefined =
    variant === "text"
      ? {
          borderBottomColor:
            "color-mix(in srgb, var(--sh-fg, var(--foreground)) 30%, transparent)",
        }
      : undefined;

  const content = (
    <>
      {label}
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.4}
        className="size-4 shrink-0 transition-[translate] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-safe:group-hover:translate-x-[3px] motion-reduce:transition-none"
      />
    </>
  );

  if (isAnchor) {
    return (
      <a
        href={href}
        className={classes}
        style={style}
        {...(opensInNewTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
        {opensInNewTab ? (
          <span className="sr-only"> (opens in a new tab)</span>
        ) : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} style={style}>
      {content}
    </Link>
  );
}

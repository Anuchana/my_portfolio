"use client";

import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type FlowButtonBaseProps = {
  text?: string;
  className?: string;
};

type FlowButtonAsButton = FlowButtonBaseProps &
  Omit<ComponentProps<"button">, "children" | "className"> & {
    href?: undefined;
  };

type FlowButtonAsLink = FlowButtonBaseProps &
  Omit<ComponentProps<"a">, "children" | "className"> & {
    href: string;
  };

export type FlowButtonProps = FlowButtonAsButton | FlowButtonAsLink;

export function FlowButton(props: FlowButtonProps) {
  const { text = "Modern Button", className } = props;
  const isLink = typeof props.href === "string";

  const rest = { ...props } as Record<string, unknown>;
  delete rest.text;
  delete rest.className;

  const classes = cn(
    "group/flow relative flex cursor-pointer items-center justify-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] border-[#333333]/40 bg-transparent px-8 py-3 text-sm font-semibold text-[#111111] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
    isLink
      ? "hover:rounded-[12px] hover:border-transparent hover:text-white active:scale-[0.95]"
      : "enabled:hover:rounded-[12px] enabled:hover:border-transparent enabled:hover:text-white enabled:active:scale-[0.95]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
    "disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
    className,
  );

  const content = (
    <>
      <span className="relative z-[1]">{text}</span>

      {/* Expanding circle: sized from the button width so long labels stay covered */}
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 left-1/2 aspect-square w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111111] opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none",
          isLink
            ? "group-hover/flow:w-[115%] group-hover/flow:opacity-100"
            : "group-enabled/flow:group-hover/flow:w-[115%] group-enabled/flow:group-hover/flow:opacity-100",
        )}
      />

      {/* Arrow slides in from the left, settles on the right and stays there */}
      <ArrowRight
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 left-[-25%] z-[9] h-4 w-4 -translate-y-1/2 fill-none stroke-[#111111] opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
          isLink
            ? "group-hover/flow:left-[calc(100%_-_2rem)] group-hover/flow:stroke-white group-hover/flow:opacity-100"
            : "group-enabled/flow:group-hover/flow:left-[calc(100%_-_2rem)] group-enabled/flow:group-hover/flow:stroke-white group-enabled/flow:group-hover/flow:opacity-100",
        )}
      />
    </>
  );

  if (isLink) {
    return (
      <a {...(rest as unknown as ComponentProps<"a">)} className={classes}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as unknown as ComponentProps<"button">;
  return (
    <button
      type={buttonProps.type ?? "button"}
      {...buttonProps}
      className={classes}
    >
      {content}
    </button>
  );
}

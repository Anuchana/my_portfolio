import type { HTMLAttributes, ReactNode } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

/**
 * Container — shared page gutter and max width (1080px content + 24px gutters).
 * Use inside each section so every section lines up on the same vertical axis.
 */
export default function Container({
  className = "",
  children,
  ...rest
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1128px] px-6 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

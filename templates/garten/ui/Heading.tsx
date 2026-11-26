import type { ReactNode } from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

type HeadingProps = {
  children: ReactNode;
  as?: HeadingLevel;
  className?: string;
};

export function Heading({
  children,
  as: Tag = "h2",
  className = "",
}: HeadingProps) {
  return (
    <Tag
      className={`heading text-[var(--farbe-dunkel)] ${className}`}
    >
      {children}
    </Tag>
  );
}

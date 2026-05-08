import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";
import { Container } from "./container";

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
}

export function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-24 sm:py-28 md:py-32", className)}
      aria-labelledby={title ? `${id}-heading` : undefined}
      {...props}
    >
      <Container>
        {(eyebrow || title || lede) && (
          <header className="mb-14 max-w-3xl md:mb-20">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {title && (
              <h2
                id={`${id}-heading`}
                className="font-display text-balance text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
              >
                {title}
              </h2>
            )}
            {lede && (
              <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-[var(--color-fg-muted)]">
                {lede}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface IconLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  external?: boolean;
}

export function IconLink({ href, children, external, className, ...props }: IconLinkProps) {
  const isExternal = external ?? href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "group/iconlink inline-flex items-center gap-1.5 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-accent)]",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {isExternal && (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform group-hover/iconlink:-translate-y-0.5 group-hover/iconlink:translate-x-0.5"
          aria-hidden
        />
      )}
    </a>
  );
}

import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition duration-200 ease-out disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm rounded-xl",
  sm: "h-9 px-3.5 text-[0.8125rem] rounded-lg",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-fg)] text-[var(--color-bg)] hover:bg-[color-mix(in_oklab,var(--color-fg)_92%,var(--color-brand))]",
  ghost:
    "border border-[var(--color-border)] text-[var(--color-fg)] hover:bg-[var(--color-surface)] hover:border-[color-mix(in_oklab,var(--color-brand)_50%,var(--color-border))]",
  link: "text-[var(--color-fg)] underline-offset-4 decoration-[color-mix(in_oklab,var(--color-fg)_30%,transparent)] hover:decoration-[var(--color-accent)] hover:text-[var(--color-accent)] underline rounded-none px-0",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  const cls = cn(base, sizes[size], variants[variant], className);

  if ("href" in props && props.href !== undefined) {
    const isExternal = props.href.startsWith("http");
    return (
      <a
        className={cls}
        rel={isExternal ? "noopener noreferrer" : undefined}
        target={isExternal ? "_blank" : undefined}
        {...props}
      />
    );
  }

  return <button className={cls} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}

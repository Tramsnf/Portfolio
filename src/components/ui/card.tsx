import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "group/card relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]",
        "transition duration-300 ease-out hover:border-[color-mix(in_oklab,var(--color-brand)_45%,var(--color-border))]",
        "hover:bg-[var(--color-surface-strong)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 sm:p-7", className)} {...props} />;
}

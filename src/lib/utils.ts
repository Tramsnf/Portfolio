import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateRange(start: string, end: string | "Present") {
  const fmt = (iso: string) => {
    const [y, m] = iso.split("-");
    const monthName = new Date(Number(y), Number(m) - 1, 1).toLocaleString("en-US", {
      month: "short",
    });
    return `${monthName} ${y}`;
  };
  return `${fmt(start)} — ${end === "Present" ? "Present" : fmt(end)}`;
}

export function yearsSince(iso: string) {
  const start = new Date(iso).getTime();
  const now = Date.now();
  return Math.floor((now - start) / (1000 * 60 * 60 * 24 * 365.25));
}

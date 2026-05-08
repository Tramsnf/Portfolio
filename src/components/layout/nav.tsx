"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "backdrop-blur-md" : "",
      )}
    >
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-[var(--color-border)] bg-[color-mix(in_oklab,var(--color-bg)_82%,transparent)]"
            : "border-transparent",
        )}
      >
        <Container>
          <nav
            aria-label="Primary"
            className="flex h-16 items-center justify-between gap-6"
          >
            <a
              href="#top"
              className="font-display text-2xl leading-none tracking-tight text-[var(--color-fg)]"
              aria-label="Smart Idima — home"
            >
              Smart<span className="text-[var(--color-accent)]">.</span>
            </a>
            <ul className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={active === l.href ? "true" : undefined}
                    className={cn(
                      "relative rounded-lg px-3 py-2 text-sm transition-colors",
                      active === l.href
                        ? "text-[var(--color-fg)]"
                        : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]",
                    )}
                  >
                    {l.label}
                    {active === l.href && (
                      <span
                        aria-hidden
                        className="absolute inset-x-3 -bottom-px h-px bg-[var(--color-accent)]"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/resume.pdf"
              className="hidden h-9 items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3.5 text-[0.8125rem] text-[var(--color-fg)] transition-colors hover:border-[color-mix(in_oklab,var(--color-brand)_50%,var(--color-border))] hover:bg-[var(--color-surface)] md:inline-flex"
              download
            >
              Résumé
            </a>
          </nav>
        </Container>
      </div>
    </header>
  );
}

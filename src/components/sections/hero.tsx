"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, Github, Linkedin, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const wordReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 * i, duration: 0.6, ease: EASE_EXPO },
  }),
};

export function Hero() {
  const reduced = useReducedMotion();
  const words = profile.role.split(" ");

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden pt-32 sm:pt-40"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-40" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[60vh] bg-gradient-to-b from-[color-mix(in_oklab,var(--color-brand)_12%,transparent)] to-transparent"
      />

      <Container>
        <div className="grid gap-14 md:grid-cols-12 md:gap-20">
          <div className="md:col-span-8">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EXPO }}
              className="eyebrow mb-7 flex items-center gap-3"
            >
              <span
                className="inline-block h-2 w-2 rounded-full bg-[var(--color-success)]"
                aria-hidden
              />
              Available for selective collaborations · {SITE.location}
            </motion.p>

            <h1
              id="hero-heading"
              className="font-display text-balance text-6xl leading-[0.95] tracking-tight sm:text-7xl md:text-[8.5rem]"
            >
              {profile.name.split(" ").map((part, i) => (
                <span key={part} className="inline-block overflow-hidden align-baseline">
                  <motion.span
                    variants={reduced ? undefined : wordReveal}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    className="inline-block"
                  >
                    {part}
                    {i === 0 && <span> </span>}
                  </motion.span>
                </span>
              ))}
            </h1>

            <h2
              className={cn(
                "mt-6 max-w-2xl font-mono text-sm uppercase tracking-[0.22em] text-[var(--color-fg-muted)] sm:text-base",
              )}
            >
              {words.map((w, i) => (
                <span key={`${w}-${i}`} className="inline-block overflow-hidden align-baseline">
                  <motion.span
                    initial={reduced ? false : { opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.45 + 0.05 * i,
                      duration: 0.5,
                      ease: EASE_EXPO,
                    }}
                    className="inline-block"
                  >
                    {w}
                    {i < words.length - 1 && <span>&nbsp;</span>}
                  </motion.span>
                </span>
              ))}
            </h2>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.55, ease: EASE_EXPO }}
              className="mt-9 max-w-2xl text-balance text-lg leading-relaxed text-[var(--color-fg-muted)]"
            >
              {profile.tagline}{" "}
              <span className="text-[var(--color-fg)]">
                Currently at Exelon (ComEd), shipping production ML and full-stack analytics for the
                power grid.
              </span>
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Button href="#projects" variant="primary">
                See the work
              </Button>
              <Button href="#contact" variant="ghost">
                Get in touch
              </Button>
              <ul className="ml-1 flex items-center gap-1.5">
                <li>
                  <a
                    aria-label="GitHub"
                    href={SITE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
                  >
                    <Github className="h-4 w-4" aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    aria-label="LinkedIn"
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    aria-label="Google Scholar"
                    href={SITE.social.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
                  >
                    <GraduationCap className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.aside
            initial={reduced ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="md:col-span-4"
            aria-label="Career highlights"
          >
            <dl className="grid grid-cols-2 gap-x-4 gap-y-8 border-l border-[var(--color-border)] pl-6 md:grid-cols-1 md:gap-y-9">
              {profile.highlights.map((h) => (
                <div key={h.label}>
                  <dt className="eyebrow">{h.label}</dt>
                  <dd className="font-display mt-2 text-4xl leading-none text-[var(--color-fg)] sm:text-5xl">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-20 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)]"
          aria-label="Scroll to About"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          Scroll
        </motion.a>
      </Container>
    </section>
  );
}

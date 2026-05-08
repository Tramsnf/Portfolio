import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/effects/reveal";
import { experience } from "@/content/experience";
import { formatDateRange } from "@/lib/utils";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="02 — Experience"
      title="Where the work has happened."
      lede="Eight years across utility analytics, software, and security. Each line ships, each line ships with metrics."
    >
      <ol className="relative space-y-14 border-l border-[var(--color-border)] pl-6 sm:pl-10">
        {experience.map((role, i) => (
          <Reveal key={`${role.company}-${role.start}`} delay={i * 0.05} as="li">
            <article className="relative">
              <span
                aria-hidden
                className="absolute -left-[1.625rem] top-2 inline-flex h-3 w-3 sm:-left-[2.625rem]"
              >
                <span className="absolute inset-0 rounded-full bg-[var(--color-bg)]" />
                <span className="relative h-3 w-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]">
                  {role.end === "Present" && (
                    <span className="absolute inset-1 rounded-full bg-[var(--color-accent)]" />
                  )}
                </span>
              </span>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-2xl leading-tight sm:text-3xl">
                  {role.title}
                </h3>
                {role.end === "Present" && (
                  <Badge variant="accent">Current</Badge>
                )}
              </div>

              <p className="mt-1 text-[var(--color-fg-muted)]">
                <span className="text-[var(--color-fg)]">{role.company}</span>
                {role.team ? ` · ${role.team}` : ""}
                <span className="mx-2 text-[var(--color-fg-subtle)]">·</span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
                  {formatDateRange(role.start, role.end)}
                </span>
              </p>

              <ul className="mt-5 space-y-3 text-[var(--color-fg-muted)]">
                {role.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden
                      className="mt-2.5 inline-block h-1 w-3 shrink-0 bg-[var(--color-fg-subtle)]"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {role.stack && (
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {role.stack.map((s) => (
                    <li key={s}>
                      <Badge variant="outline">{s}</Badge>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

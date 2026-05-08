import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/effects/reveal";
import { projects } from "@/content/projects";
import type { Project } from "@/content/projects";

const statusVariant: Record<Project["status"], "accent" | "success" | "default"> = {
  Production: "success",
  Shipped: "accent",
  "Open Source": "default",
  Research: "default",
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 — Projects"
      title="Production-grade work, with the metrics that prove it."
      lede="A selection from production ML systems, full-stack platforms, and open-source tooling. Each card opens to its public source or links to the impact context."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:gap-7">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 2) * 0.08}>
            <Card className="h-full">
              <CardBody className="flex h-full flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={statusVariant[p.status]}>{p.status}</Badge>
                  <Badge variant="outline">{p.category}</Badge>
                  <span className="ml-auto font-mono text-xs text-[var(--color-fg-subtle)]">
                    {p.year}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl leading-tight">{p.title}</h3>

                <p className="mt-2 text-[var(--color-fg)]">{p.tagline}</p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                  {p.description}
                </p>

                <div className="mt-6 grid gap-2 rounded-xl bg-[var(--color-surface-strong)] p-4">
                  <p className="eyebrow">Impact</p>
                  <ul className="grid gap-1.5 text-sm text-[var(--color-fg)]">
                    {p.outcome.map((o) => (
                      <li key={o} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 inline-block h-1 w-2 shrink-0 bg-[var(--color-accent)]"
                        />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 8).map((s) => (
                    <li key={s}>
                      <Badge variant="outline">{s}</Badge>
                    </li>
                  ))}
                  {p.stack.length > 8 && (
                    <li>
                      <Badge variant="outline">+{p.stack.length - 8}</Badge>
                    </li>
                  )}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                  <a
                    href={`/projects/${p.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--color-fg)] underline-offset-4 hover:text-[var(--color-accent)] hover:underline"
                  >
                    Read more
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  {p.github && (
                    <a
                      aria-label={`${p.title} on GitHub`}
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-2.5 text-xs text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden />
                      Source
                    </a>
                  )}
                </div>
              </CardBody>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

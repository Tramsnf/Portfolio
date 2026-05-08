import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/effects/reveal";
import { papers, reviewerRoles } from "@/content/research";
import { SITE } from "@/lib/site";

export function Research() {
  return (
    <Section
      id="research"
      eyebrow="04 — Research"
      title="Five papers, three as first author."
      lede="On SCADA intrusion detection, explainable threat hunting at IoT scale, predictive maintenance for the aging US grid, and post-quantum cryptography. Indexed on Google Scholar."
    >
      <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {papers.map((paper, i) => (
          <Reveal as="li" key={paper.title} delay={i * 0.04}>
            <article className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-2">
                <p className="font-mono text-sm text-[var(--color-fg-muted)]">
                  {paper.year}
                </p>
                <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
                  {paper.venue}
                </p>
              </div>
              <div className="sm:col-span-10">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-2xl leading-snug">{paper.title}</h3>
                </div>
                <p className="mt-2 text-[var(--color-fg-muted)]">{paper.blurb}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge variant={paper.role === "First Author" ? "accent" : "outline"}>
                    {paper.role}
                  </Badge>
                  {paper.topics.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      <Reveal>
        <div className="mt-12 grid gap-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-3">Service</p>
            <p className="text-[var(--color-fg)]">
              Reviewing & judging across academic and industry programs.
            </p>
          </div>
          <ul className="space-y-3 md:col-span-8">
            {reviewerRoles.map((r) => (
              <li key={r.name} className="text-[var(--color-fg-muted)]">
                <span className="text-[var(--color-fg)]">{r.name}</span>
                <span className="mx-2 text-[var(--color-fg-subtle)]">·</span>
                {r.detail}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <p className="mt-8 text-sm text-[var(--color-fg-muted)]">
          Full bibliography on{" "}
          <a
            href={SITE.social.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-fg)] underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Google Scholar
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}

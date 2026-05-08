import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/effects/reveal";
import { skillGroups, certifications, memberships, education } from "@/content/skills";
import { formatDateRange } from "@/lib/utils";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="05 — Stack"
      title="The toolkit, organized by job."
      lede="Languages, libraries, and infrastructure I use in production. Listed by domain, not in alphabetical noise."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.06}>
            <article className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="font-display text-2xl leading-tight">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                {group.blurb}
              </p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((it) => (
                  <li key={it}>
                    <Badge variant="outline">{it}</Badge>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <article className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <h3 className="font-display text-2xl">Certifications</h3>
            <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-[var(--color-fg-muted)] sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c} className="flex gap-2">
                  <span
                    aria-hidden
                    className="mt-2 inline-block h-1 w-2 shrink-0 bg-[var(--color-accent)]"
                  />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
              Member · {memberships.join(" · ")}
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-5">
          <article className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <h3 className="font-display text-2xl">Education</h3>
            <ul className="mt-5 space-y-5">
              {education.map((e) => (
                <li key={`${e.school}-${e.start}`} className="text-[var(--color-fg-muted)]">
                  <p className="text-[var(--color-fg)]">{e.school}</p>
                  <p>{e.degree}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
                    {formatDateRange(e.start, e.end)}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}

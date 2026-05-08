import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/effects/reveal";
import { SITE } from "@/lib/site";
import { Github, Linkedin, GraduationCap, Mail } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact" eyebrow="06 — Contact">
      <Reveal>
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 sm:p-14">
          <div className="grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-7">
              <h2
                id="contact-heading"
                className="font-display text-balance text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
              >
                Have a hard problem worth shipping?
              </h2>
              <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-[var(--color-fg-muted)]">
                I take on a small number of new collaborations each year — production ML, full-stack
                analytics, and grid-adjacent systems where reliability matters more than novelty.
                Email is fastest.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href={`mailto:${SITE.email}`} variant="primary">
                  <Mail className="h-4 w-4" aria-hidden />
                  {SITE.email}
                </Button>
                <Button href="/resume.pdf" variant="ghost">
                  Download résumé
                </Button>
              </div>
            </div>

            <aside className="md:col-span-5">
              <p className="eyebrow mb-5">Find me at</p>
              <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                <li>
                  <a
                    href={SITE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4 text-[var(--color-fg)] hover:text-[var(--color-accent)]"
                  >
                    <Github className="h-4 w-4" aria-hidden />
                    <span className="flex-1">GitHub</span>
                    <span className="font-mono text-xs text-[var(--color-fg-subtle)] group-hover:text-[var(--color-accent)]">
                      @Tramsnf
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4 text-[var(--color-fg)] hover:text-[var(--color-accent)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden />
                    <span className="flex-1">LinkedIn</span>
                    <span className="font-mono text-xs text-[var(--color-fg-subtle)] group-hover:text-[var(--color-accent)]">
                      /in/smart-idima
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4 text-[var(--color-fg)] hover:text-[var(--color-accent)]"
                  >
                    <GraduationCap className="h-4 w-4" aria-hidden />
                    <span className="flex-1">Google Scholar</span>
                    <span className="font-mono text-xs text-[var(--color-fg-subtle)] group-hover:text-[var(--color-accent)]">
                      Publications
                    </span>
                  </a>
                </li>
              </ul>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
                Based in {SITE.location} · CT (UTC-6 / UTC-5)
              </p>
            </aside>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

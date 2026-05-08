import { Container } from "@/components/ui/container";
import { SITE } from "@/lib/site";
import { Github, Linkedin, GraduationCap, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--color-border)] py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
            © {year} Smart Idima · {SITE.location}
          </p>
          <ul className="flex items-center gap-1.5">
            <li>
              <a
                aria-label="GitHub"
                href={SITE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
              >
                <GraduationCap className="h-4 w-4" aria-hidden />
              </a>
            </li>
            <li>
              <a
                aria-label="Email"
                href={`mailto:${SITE.email}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-fg)]"
              >
                <Mail className="h-4 w-4" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}

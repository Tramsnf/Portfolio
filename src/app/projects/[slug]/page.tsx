import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return pageMetadata({ title: "Not Found", noIndex: true });
  return pageMetadata({
    title: project.title,
    description: `${project.tagline} ${project.description.slice(0, 140)}`,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <article className="pt-32 sm:pt-40">
          <Container>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              All projects
            </Link>

            <header className="mt-9 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{project.status}</Badge>
                <Badge variant="outline">{project.category}</Badge>
                <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
                  {project.year}
                </span>
              </div>
              <h1 className="mt-6 font-display text-balance text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
                {project.title}
              </h1>
              <p className="mt-5 text-balance text-lg text-[var(--color-fg-muted)]">
                {project.tagline}
              </p>
            </header>

            <div className="mt-14 grid gap-12 md:grid-cols-12">
              <section className="md:col-span-8">
                <p className="text-lg leading-relaxed text-[var(--color-fg)]">
                  {project.description}
                </p>

                <h2 className="mt-12 font-display text-3xl">Outcomes</h2>
                <ul className="mt-5 space-y-3">
                  {project.outcome.map((o) => (
                    <li key={o} className="flex gap-3 leading-relaxed text-[var(--color-fg)]">
                      <span
                        aria-hidden
                        className="mt-2.5 inline-block h-1 w-2.5 shrink-0 bg-[var(--color-accent)]"
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <aside className="md:col-span-4">
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                  <p className="eyebrow mb-3">Stack</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <li key={s}>
                        <Badge variant="outline">{s}</Badge>
                      </li>
                    ))}
                  </ul>

                  {(project.github || project.links?.length) && (
                    <>
                      <hr className="my-6 border-[var(--color-border)]" />
                      <p className="eyebrow mb-3">Links</p>
                      <div className="flex flex-col gap-2">
                        {project.github && (
                          <Button href={project.github} variant="ghost" size="sm">
                            <Github className="h-3.5 w-3.5" aria-hidden />
                            View on GitHub
                          </Button>
                        )}
                        {project.links?.map((l) => (
                          <Button key={l.href} href={l.href} variant="ghost" size="sm">
                            {l.label}
                          </Button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </aside>
            </div>
          </Container>
        </article>
      </main>
      <Footer />
    </>
  );
}

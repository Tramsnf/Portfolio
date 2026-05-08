import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] items-center">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">404 — Not found</p>
          <h1 className="mt-4 font-display text-balance text-6xl leading-[1.05] sm:text-7xl">
            That page is between systems.
          </h1>
          <p className="mt-6 text-lg text-[var(--color-fg-muted)]">
            The URL is wrong, or the content has moved. Head back to the home page and try again.
          </p>
          <div className="mt-9">
            <Button href="/" variant="primary">
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}

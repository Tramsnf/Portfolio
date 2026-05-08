import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/effects/reveal";
import { profile } from "@/content/profile";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 — About"
      title={
        <>
          <span className="text-[var(--color-fg-muted)]">I build systems where </span>
          data,
          <span className="text-[var(--color-fg-muted)]"> software, and </span>
          security
          <span className="text-[var(--color-fg-muted)]"> meet the </span>grid.
        </>
      }
    >
      <div className="grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div className="space-y-6 text-lg leading-relaxed text-[var(--color-fg-muted)]">
            <p>{profile.intro}</p>
            <p>
              The work I most care about closes the gap between the model and the operator. A
              forecast that lives in a notebook is interesting; a forecast in a Power BI dashboard
              that a Care Center director uses to staff her team tomorrow morning is what changes
              the meeting. I optimize for the second.
            </p>
            <p>
              I write papers when the work is novel enough to defend in public — five so far, three
              as first author, on intrusion detection in SCADA, explainable threat hunting in IoT,
              and predictive maintenance for the aging US grid. I review for ICLR&nbsp;workshops and
              CMU&nbsp;LTI when invited.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="md:col-span-5">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <p className="eyebrow mb-3">{profile.status.label}</p>
            <p className="text-base leading-relaxed text-[var(--color-fg)]">
              {profile.status.detail}
            </p>
            <hr className="my-6 border-[var(--color-border)]" />
            <dl className="grid grid-cols-2 gap-y-5 font-mono text-xs">
              <dt className="text-[var(--color-fg-subtle)]">Based in</dt>
              <dd className="text-right text-[var(--color-fg)]">Bensenville, IL</dd>
              <dt className="text-[var(--color-fg-subtle)]">Latest role</dt>
              <dd className="text-right text-[var(--color-fg)]">ComEd · Real Time Analyst</dd>
              <dt className="text-[var(--color-fg-subtle)]">Education</dt>
              <dd className="text-right text-[var(--color-fg)]">M.S. CIS · WIU · 2023</dd>
              <dt className="text-[var(--color-fg-subtle)]">Certifications</dt>
              <dd className="text-right text-[var(--color-fg)]">Sec+ · CEH · CCNA</dd>
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

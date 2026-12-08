import type { Metadata } from "next";
import {
  CheckCircle2,
  Compass,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Users,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { ResumeButtons } from "@/components/ui/ResumeButtons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Zaiba Alam — Senior React Native Developer with 4+ years of experience building cross-platform Android and iOS applications.",
};

export default function AboutPage() {
  const { about, education } = profileData;

  return (
    <>
      <section className="border-b border-border-subtle bg-grid-pattern">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="space-y-5">
              <span className="inline-flex items-center rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-violet">
                About Zaiba Alam
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                {about.headline}
              </h1>
              <div className="space-y-4 pt-2 text-base leading-relaxed text-muted sm:text-lg">
                {about.summaryParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-3">
                <ResumeButtons />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border-subtle bg-secondary p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <Sparkles className="h-5 w-5 text-accent-violet" />
                <span>Technical Interests</span>
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {about.technicalInterests.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="h-full rounded-2xl border border-border-subtle bg-secondary p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <Lightbulb className="h-5 w-5 text-accent-blue" />
                <span>Development Philosophy</span>
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {about.developmentPhilosophy.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-border-subtle bg-secondary p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <Users className="h-5 w-5 text-emerald-500" />
                <span>What I Bring to a Team</span>
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {about.teamValue.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-secondary p-6">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                  <Compass className="h-5 w-5 text-accent-violet" />
                  <span>Career Focus</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {about.careerFocus}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-background/70 p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                  <GraduationCap className="h-4 w-4 text-accent-blue" />
                  <span>Education</span>
                </h3>
                <div className="mt-2 space-y-1 text-sm">
                  <p className="font-semibold text-foreground">
                    {education.degree} — {education.branch}
                  </p>
                  <p className="text-muted">
                    {education.institution} (Affiliated to{" "}
                    {education.affiliation})
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {education.duration}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

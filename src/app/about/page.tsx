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
    "Learn about Sonu Bharati — Frontend and Full Stack Developer experienced in React.js, React Native, TypeScript, and the MERN stack.",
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
                About {profileData.name}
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

      <section className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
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
            <div className="h-full rounded-2xl border border-border-subtle bg-secondary p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <Compass className="h-5 w-5 text-accent-violet" />
                <span>Career Focus</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {about.careerFocus}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Education */}
        <Reveal delay={0.2}>
          <div className="rounded-2xl border border-border-subtle bg-secondary p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <GraduationCap className="h-5 w-5 text-accent-violet" />
              <span>Education</span>
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {education.map((edu) => (
                <div
                  key={`${edu.institution}-${edu.duration}`}
                  className="rounded-xl border border-border-subtle bg-background/70 p-4"
                >
                  <div className="font-mono text-xs text-accent-violet">
                    {edu.duration}
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-foreground/85">
                    {edu.branch}
                    {edu.score ? ` — ${edu.score}` : ""}
                  </p>
                  <p className="mt-2 text-xs text-muted">{edu.institution}</p>
                  <p className="text-[11px] text-muted/80">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <ContactCTA />
    </>
  );
}

import type { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { SkillsOverview } from "@/components/sections/SkillsOverview";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Zaiba Alam across React Native, Android, iOS, TypeScript, Redux Toolkit, Firebase, CI/CD, Performance Optimization, and Generative AI.",
};

export default function SkillsPage() {
  return (
    <>
      <section className="border-b border-border-subtle bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-violet">
                Capabilities
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Technical Skills Dashboard
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Organized across mobile engineering, state management, backend
                integrations, release automation, and additional Generative AI
                learning.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SkillsOverview categories={skillCategories} interactive />
      </section>

      <ContactCTA />
    </>
  );
}

import type { Metadata } from "next";
import { experienceData } from "@/data/experience";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Sonu Bharati building responsive websites and cross-platform mobile apps with React.js, React Native, Node.js, and MongoDB.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="border-b border-border-subtle bg-grid-pattern">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-violet">
                Career Timeline
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Professional Experience
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Developing production web and cross-platform mobile applications
                across food ordering, social networking, and e-commerce domains.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <ExperienceTimeline items={experienceData} defaultExpandAll />
      </section>

      <ContactCTA />
    </>
  );
}

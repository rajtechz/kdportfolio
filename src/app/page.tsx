import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experienceData } from "@/data/experience";
import { skillCategories } from "@/data/skills";
import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { SkillsOverview } from "@/components/sections/SkillsOverview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const coreSkills = skillCategories.slice(0, 4);

  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />

      {/* Experience Snapshot */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-violet">
                Experience
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Professional Experience
              </h2>
              <p className="max-w-2xl text-base text-muted">
                Building production web and cross-platform mobile applications
                with React.js, React Native, Node.js, and MongoDB.
              </p>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-violet transition-colors hover:text-accent-blue"
            >
              <span>View experience details</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10">
          <ExperienceTimeline items={experienceData} defaultExpandAll />
        </div>
      </section>

      {/* Skills Snapshot */}
      <section className="border-t border-border-subtle bg-secondary/25">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <span className="inline-flex items-center rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-blue">
                  Technical Stack
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Core Engineering Capabilities
                </h2>
                <p className="max-w-2xl text-base text-muted">
                  Focused on React.js, React Native, TypeScript, Node.js,
                  Express.js, and MongoDB.
                </p>
              </div>
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-violet transition-colors hover:text-accent-blue"
              >
                <span>Explore all {skillCategories.length} categories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10">
            <SkillsOverview categories={coreSkills} interactive={false} />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

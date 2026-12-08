import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Production web and mobile projects built by Sonu Bharati: Meal Ji, Khushpehno, SceneZone, Vibgyor, and Learning Saint.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-border-subtle bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-blue">
                Portfolio
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Projects &amp; Case Studies
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Responsive web platforms and cross-platform React Native mobile
                applications across food ordering, e-commerce, event booking,
                social networking, and EdTech.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <ContactCTA />
    </>
  );
}

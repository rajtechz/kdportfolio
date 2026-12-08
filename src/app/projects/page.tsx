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
    "Featured React Native mobile applications (Khush Pehno, Learning Saint, Vibgyor) and personal Generative AI learning projects by Zaiba Alam.",
};

export default function ProjectsPage() {
  const productionProjects = projectsData.filter(
    (project) => !project.isPersonalLearning
  );
  const learningProjects = projectsData.filter(
    (project) => project.isPersonalLearning
  );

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
                Production cross-platform mobile applications built with React
                Native, alongside personal Generative AI learning work.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-14">
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Featured Mobile Applications
              </h2>
              <p className="text-sm text-muted">
                Cross-platform Android &amp; iOS apps engineered with React
                Native, TypeScript/JavaScript, Redux Toolkit, and Firebase.
              </p>
            </div>

            <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {productionProjects.map((project) => (
                <StaggerItem key={project.slug} className="h-full">
                  <ProjectCard project={project} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="space-y-6 border-t border-border-subtle pt-12">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Personal Learning Project
              </h2>
              <p className="text-sm text-muted">
                Independent hands-on exploration in Python and Generative AI
                (separate from professional company experience).
              </p>
            </div>

            <StaggerContainer className="grid gap-6 md:grid-cols-2">
              {learningProjects.map((project) => (
                <StaggerItem key={project.slug} className="h-full">
                  <ProjectCard project={project} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Layers,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectDetails({ project }: { project: ProjectItem }) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Projects</span>
      </Link>

      <header className="mt-8 space-y-4 border-b border-border-subtle pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
              project.isPersonalLearning
                ? "border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                : "border border-accent-violet/30 bg-accent-violet/10 text-accent-violet"
            )}
          >
            {project.isPersonalLearning ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : (
              <Smartphone className="h-3.5 w-3.5" />
            )}
            <span>{project.category}</span>
          </span>

          {project.platformLabel && (
            <span className="rounded-full border border-border-subtle bg-secondary px-3 py-1 font-mono text-xs text-muted">
              {project.platformLabel}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>

        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {project.fullDescription}
        </p>

        {project.isPersonalLearning && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
            This is a personal learning project built to explore Python,
            Retrieval-Augmented Generation (RAG), and agentic workflows—not
            professional company experience.
          </div>
        )}

        {project.projectUrl && (
          <div className="pt-2">
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95"
            >
              <span>Open Project</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-border-subtle bg-secondary p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <CheckCircle2 className="h-5 w-5 text-accent-violet" />
            <span>Key Features</span>
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border-subtle bg-secondary p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <Layers className="h-5 w-5 text-accent-blue" />
            <span>Engineering Highlights</span>
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {project.architectureHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-border-subtle pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Technology Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-subtle bg-background/80 px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}

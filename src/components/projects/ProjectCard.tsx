import Link from "next/link";
import { ArrowRight, ExternalLink, Smartphone, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-secondary p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-violet/50 hover:shadow-lg hover:shadow-accent-violet/5"
      )}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                  project.isPersonalLearning
                    ? "border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    : "border border-accent-violet/30 bg-accent-violet/10 text-accent-violet"
                )}
              >
                {project.isPersonalLearning ? (
                  <Sparkles className="h-3 w-3" />
                ) : (
                  <Smartphone className="h-3 w-3" />
                )}
                <span>{project.category}</span>
              </span>
            </div>
            <h3 className="pt-1 text-xl font-bold tracking-tight text-foreground group-hover:text-accent-violet transition-colors">
              {project.title}
            </h3>
          </div>
          {project.platformLabel && (
            <span className="shrink-0 rounded-md border border-border-subtle bg-tertiary px-2 py-1 font-mono text-[11px] text-muted">
              {project.platformLabel}
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border-subtle/70 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent-violet"
        >
          <span>{project.projectUrl ? "Case Study" : "View Details"}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        {project.projectUrl && (
          <a
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-foreground"
          >
            <span>Live Link</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

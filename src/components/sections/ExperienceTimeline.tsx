"use client";

import * as React from "react";
import { Briefcase, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import type { ExperienceItem } from "@/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  defaultExpandAll?: boolean;
}

export function ExperienceTimeline({
  items,
  defaultExpandAll = false,
}: ExperienceTimelineProps) {
  const [expandedIds, setExpandedIds] = React.useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      items.forEach((item, index) => {
        initial[item.id] = defaultExpandAll ? true : index === 0;
      });
      return initial;
    }
  );

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border-subtle sm:before:left-6">
      {items.map((item, index) => {
        const isExpanded = Boolean(expandedIds[item.id]);

        return (
          <Reveal key={item.id} delay={index * 0.05}>
            <div className="relative pl-11 sm:pl-16">
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-2 top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:left-3.5",
                  item.isCurrent
                    ? "border-accent-violet bg-accent-violet/20 text-accent-violet ring-4 ring-accent-violet/10"
                    : "border-border-subtle bg-secondary text-muted"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    item.isCurrent ? "bg-accent-violet" : "bg-muted"
                  )}
                />
              </span>

              <div className="rounded-2xl border border-border-subtle bg-secondary p-5 transition-colors hover:border-accent-violet/40 sm:p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                        {item.company}
                      </h3>
                      {item.isCurrent && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          Latest Role
                        </span>
                      )}
                    </div>
                    <p className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-violet">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{item.role}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-start">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-background/70 px-3 py-1 font-mono text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5 text-accent-blue" />
                      <span>{item.duration}</span>
                    </span>
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Expandable Responsibilities */}
                <div className="mt-4 border-t border-border-subtle/70 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-accent-violet"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4" />
                        <span>Hide Responsibilities</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        <span>
                          View Responsibilities ({item.responsibilities.length})
                        </span>
                      </>
                    )}
                  </button>

                  {isExpanded && (
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                      {item.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

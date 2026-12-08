"use client";

import * as React from "react";
import {
  Code2,
  Flame,
  Gauge,
  Layers,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { SkillCategory } from "@/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/MotionPrimitives";

const iconMap = {
  Smartphone,
  Code2,
  Layers,
  Server,
  Flame,
  Gauge,
  Rocket,
  Sparkles,
};

interface SkillsOverviewProps {
  categories: SkillCategory[];
  interactive?: boolean;
}

export function SkillsOverview({
  categories,
  interactive = true,
}: SkillsOverviewProps) {
  const [selectedId, setSelectedId] = React.useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? categories
      : categories.filter((category) => category.id === selectedId);

  return (
    <div className="space-y-8">
      {interactive && (
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={cn(
              "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
              selectedId === "all"
                ? "border-accent-violet bg-accent-violet/15 text-foreground"
                : "border-border-subtle bg-secondary text-muted hover:text-foreground"
            )}
          >
            All Categories ({categories.length})
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedId === category.id}
              onClick={() => setSelectedId(category.id)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
                selectedId === category.id
                  ? "border-accent-violet bg-accent-violet/15 text-foreground"
                  : "border-border-subtle bg-secondary text-muted hover:text-foreground"
              )}
            >
              {category.title}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {visibleCategories.map((category, index) => {
          const Icon = iconMap[category.iconName];
          const isAI = category.id === "generative-ai";

          return (
            <Reveal key={category.id} delay={index * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-secondary p-6 transition-colors hover:border-accent-violet/40">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border",
                          isAI
                            ? "border-amber-500/30 bg-amber-500/10 text-amber-500"
                            : "border-accent-violet/30 bg-accent-violet/10 text-accent-violet"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-foreground">
                          {category.title}
                        </h3>
                        <p className="text-xs text-muted">
                          {category.skills.length} capabilities
                        </p>
                      </div>
                    </div>
                    {isAI && (
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Additional Learning
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-muted">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border-subtle bg-background/70 px-3 py-1 text-xs font-medium text-foreground/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

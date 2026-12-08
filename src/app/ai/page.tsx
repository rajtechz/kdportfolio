import type { Metadata } from "next";
import { Award, BookOpen, Calendar, Clock, ExternalLink, Sparkles, UserCheck } from "lucide-react";
import { certificationsData } from "@/data/certifications";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "AI & Learning",
  description:
    "Zaiba Alam's additional hands-on learning in Python, Generative AI, RAG, LangChain, LangGraph, AI Agents, and Udemy certification.",
};

export default function AILearningPage() {
  const aiSkills = skillCategories.find((c) => c.id === "generative-ai");
  const aiProject = projectsData.find((p) => p.isPersonalLearning);

  return (
    <>
      <section className="border-b border-border-subtle bg-grid-pattern">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Additional Skill Area</span>
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Generative AI &amp; Continuous Learning
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Alongside 4+ years of production React Native development, I
                have built hands-on learning experience in Python, LLMs,
                Retrieval-Augmented Generation (RAG), and agentic workflows.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Certification Section */}
        <Reveal>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Certification
            </h2>

            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-secondary p-6 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs font-semibold text-accent-violet">
                    <Award className="h-3.5 w-3.5" />
                    <span>{cert.platform} Verified Certificate</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                    {cert.title}
                  </h3>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-accent-blue" />
                      <span>{cert.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-accent-violet" />
                      <span>{cert.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="h-4 w-4 text-emerald-500" />
                      <span>Instructors: {cert.instructors.join(" & ")}</span>
                    </span>
                  </div>
                </div>

                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-violet/20 transition-all hover:opacity-95"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        {/* AI Knowledge Assistant Personal Learning Project */}
        {aiProject && (
          <Reveal delay={0.05}>
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Hands-On Learning Project
                </h2>
                <p className="text-sm text-muted">
                  Built independently to practice document ingestion, vector
                  embeddings, and RAG pipelines.
                </p>
              </div>
              <div className="max-w-2xl">
                <ProjectCard project={aiProject} />
              </div>
            </div>
          </Reveal>
        )}

        {/* AI Skills */}
        {aiSkills && (
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border-subtle bg-secondary p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-amber-500" />
                <h2 className="text-xl font-bold text-foreground">
                  Generative AI &amp; Python Stack
                </h2>
              </div>
              <p className="mt-2 text-sm text-muted">{aiSkills.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {aiSkills.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border-subtle bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </section>

      <ContactCTA />
    </>
  );
}

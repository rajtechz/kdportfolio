import Link from "next/link";
import { ArrowRight, Code2, Layers, Smartphone } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ResumeButtons } from "@/components/ui/ResumeButtons";

const pillars = [
  {
    icon: Code2,
    title: "Responsive Web Development",
    description:
      "Modern React.js applications styled with Tailwind CSS, Material UI, and Bootstrap for seamless desktop and mobile experiences.",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile Apps",
    description:
      "Production Android and iOS apps built with React Native, reusable UI components, navigation flows, and native toolchains.",
  },
  {
    icon: Layers,
    title: "MERN Stack & REST APIs",
    description:
      "Full-stack integrations with Node.js, Express.js, and MongoDB covering authentication, payments, order tracking, and real-time feeds.",
  },
];

export function AboutPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-violet">
              About Me
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {profileData.about.headline}
            </h2>
            <p className="text-base leading-relaxed text-muted">
              {profileData.about.summaryParagraphs[0]}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-violet transition-colors hover:text-accent-blue"
              >
                <span>Read full background</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ResumeButtons variant="compact" showViewLink={false} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group flex gap-4 rounded-xl border border-border-subtle bg-secondary p-5 transition-all hover:border-accent-violet/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-violet/25 bg-accent-violet/10 text-accent-violet">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

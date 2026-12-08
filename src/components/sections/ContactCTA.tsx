import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ResumeButtons } from "@/components/ui/ResumeButtons";

export function ContactCTA() {
  return (
    <section className="border-t border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-secondary via-secondary to-accent-violet/10 p-8 sm:p-12">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {profileData.availability}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Have a Project or Opportunity in Mind?
              </h2>
              <p className="text-base leading-relaxed text-muted">
                I&apos;m always interested in connecting with teams building
                scalable web and mobile products and exploring Frontend or Full
                Stack development opportunities.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-violet/20 transition-all hover:opacity-95"
                >
                  <Mail className="h-4 w-4" />
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <ResumeButtons variant="outline" showViewLink={false} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

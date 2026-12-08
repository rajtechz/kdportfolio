import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profileData } from "@/data/profile";
import { ContactForm } from "@/components/sections/ContactForm";
import { ResumeButtons } from "@/components/ui/ResumeButtons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sonu Bharati — Frontend / Full Stack Developer. Reach out via form, email, or phone.",
};

export default function ContactPage() {
  const { social, availability, location } = profileData;

  return (
    <>
      <section className="border-b border-border-subtle bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {availability}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Have a Project or Opportunity in Mind?
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                I&apos;m always interested in connecting with teams building
                scalable web and mobile products and exploring Frontend or Full
                Stack opportunities.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="space-y-4 rounded-2xl border border-border-subtle bg-secondary p-6">
                <h2 className="text-lg font-bold text-foreground">
                  Direct Contact
                </h2>

                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${social.email}`}
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/60 p-3.5 transition-colors hover:border-accent-violet/50"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent-violet" />
                    <div>
                      <div className="text-xs text-muted">Email</div>
                      <div className="font-medium text-foreground">
                        {social.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`tel:${social.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/60 p-3.5 transition-colors hover:border-accent-violet/50"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent-blue" />
                    <div>
                      <div className="text-xs text-muted">Phone</div>
                      <div className="font-medium text-foreground">
                        {social.phone}
                      </div>
                    </div>
                  </a>

                  {social.linkedin && (
                    <a
                      href={social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/60 p-3.5 transition-colors hover:border-accent-violet/50"
                    >
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-accent-blue" />
                      <div>
                        <div className="text-xs text-muted">LinkedIn</div>
                        <div className="font-medium text-foreground">
                          View Profile
                        </div>
                      </div>
                    </a>
                  )}

                  {social.github && (
                    <a
                      href={social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/60 p-3.5 transition-colors hover:border-accent-violet/50"
                    >
                      <GitHubIcon className="h-4 w-4 shrink-0 text-foreground" />
                      <div>
                        <div className="text-xs text-muted">GitHub</div>
                        <div className="font-medium text-foreground">
                          View Repositories
                        </div>
                      </div>
                    </a>
                  )}

                  <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/60 p-3.5">
                    <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <div className="text-xs text-muted">Location</div>
                      <div className="font-medium text-foreground">
                        {location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <ResumeButtons />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Code2, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profileData } from "@/data/profile";

const emptySubscribe = () => () => {};

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const currentYear = React.useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold text-foreground"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-violet/30 bg-accent-violet/10 text-accent-violet">
                <Code2 className="h-4 w-4" />
              </span>
              <span>{profileData.name}</span>
            </Link>
            <p className="text-sm font-medium text-muted">
              {profileData.title}
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Building responsive web applications and cross-platform mobile
              apps with React.js, React Native, TypeScript, and the MERN stack.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {profileData.social.github && (
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profileData.name} on GitHub`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-secondary px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent-violet/50 hover:text-foreground"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {profileData.social.linkedin && (
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profileData.name} on LinkedIn`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-secondary px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent-violet/50 hover:text-foreground"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
              <a
                href={`mailto:${profileData.social.email}`}
                aria-label={`Email ${profileData.name}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-secondary px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent-violet/50 hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent-violet"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-muted sm:flex-row">
          <p>
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p>Designed and built with Next.js, TypeScript and React.</p>
        </div>
      </div>
    </footer>
  );
}

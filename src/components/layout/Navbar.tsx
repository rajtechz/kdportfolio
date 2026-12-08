"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-40 mx-auto w-[min(100%-24px,1200px)]">
      <div className="flex min-h-[68px] items-center justify-between gap-4 rounded-full border border-border-subtle/90 bg-secondary/80 px-3 py-2 shadow-lg shadow-emerald-500/5 backdrop-blur-xl sm:px-4">
        <Link
          href="/"
          className="group inline-flex min-w-max items-center gap-3 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-accent-violet/70 bg-emerald-500/20 shadow-md shadow-emerald-500/25 transition-transform group-hover:scale-105">
            <Image
              src={profileData.portraitPath}
              alt={profileData.name}
              fill
              unoptimized
              sizes="40px"
              className="object-cover object-top"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold">{profileData.name}</span>
            <span className="text-[11px] font-medium text-muted">
              Full Stack Dev
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all",
                  isActive
                    ? "bg-accent-violet/15 text-accent-violet shadow-[inset_0_-2px_0_var(--accent-violet)]"
                    : "text-muted hover:bg-accent-violet/10 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profileData.resumePath}
            download={profileData.resumeFileName}
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-500/20 transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <ThemeToggle />
          <MobileMenu navItems={navItems} />
        </div>
      </div>
    </header>
  );
}

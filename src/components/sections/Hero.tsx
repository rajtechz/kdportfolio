"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profileData } from "@/data/profile";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative -mt-[84px] flex min-h-[calc(100vh+20px)] items-center overflow-hidden border-b border-border-subtle pt-[118px] pb-16 sm:pb-20">
      {/* Reference-style radial ambient glows (Rose Pink + Soft Lavender-Blush) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_8%_10%,rgba(244,114,182,0.22),transparent_24rem),radial-gradient(circle_at_88%_14%,rgba(251,113,133,0.18),transparent_26rem),radial-gradient(circle_at_72%_88%,rgba(192,132,252,0.16),transparent_22rem)] dark:bg-[radial-gradient(circle_at_8%_10%,rgba(244,114,182,0.24),transparent_24rem),radial-gradient(circle_at_88%_14%,rgba(251,113,133,0.2),transparent_26rem),radial-gradient(circle_at_72%_88%,rgba(192,132,252,0.18),transparent_22rem)]"
      />

      {/* Masked grid + dot pattern */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 -z-10"
      />

      {/* Right edge decorative scanline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[14%] -right-px -z-10 hidden h-[240px] w-[110px] rounded-l-[34px] border border-r-0 border-pink-400/20 opacity-50 [background:repeating-linear-gradient(0deg,rgba(244,114,182,0.16)_0_1px,transparent_1px_10px)] lg:block"
      />

      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.92fr)] lg:gap-16">
        {/* Left Content */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 space-y-6"
        >
          {/* Kicker Pill with Status Pulse */}
          <div className="inline-flex min-h-[36px] items-center gap-2.5 rounded-full border border-pink-500/35 bg-secondary/75 px-4 py-1 text-xs font-bold tracking-wider text-foreground shadow-lg shadow-pink-500/10 backdrop-blur-md">
            <span className="relative h-2.5 w-2.5 rounded-full bg-accent-pink shadow-[0_0_16px_var(--accent-pink)]">
              <span className="animate-status-pulse absolute -inset-1.5 rounded-full border border-emerald-400/60" />
            </span>
            <span>{profileData.hero.badge}</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="max-w-[590px] text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {profileData.hero.heading}
              <span className="mt-3 block text-lg font-bold leading-snug text-accent-pink drop-shadow-[0_0_24px_rgba(244,114,182,0.28)] sm:text-2xl">
                {profileData.title} · {profileData.experienceYears} Experience
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
              {profileData.hero.subheading}
            </p>

            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {profileData.hero.supportingText}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-pink-500/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={profileData.resumePath}
              download="zaiba-alam-resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-pink-500/35 bg-secondary/75 px-5 py-3 text-sm font-bold text-foreground backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent-pink"
            >
              <Download className="h-4 w-4 text-accent-pink" />
              <span>Download Resume</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-secondary/50 px-5 py-3 text-sm font-semibold text-muted backdrop-blur-md transition-all hover:border-accent-pink/50 hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              <span>Let&apos;s Connect</span>
            </Link>
          </div>

          {/* Glassmorphic Hero Stats Row */}
          <div className="grid max-w-[660px] grid-cols-2 gap-3.5 pt-4 sm:grid-cols-4">
            {profileData.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-pink-500/20 bg-secondary/70 p-4 shadow-md shadow-pink-500/5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-pink-500/45"
              >
                <div className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-accent-pink">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Visual: Reference-Style Rotated Frames + Glass Stage + Floating Pills */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.55,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto w-full max-w-[440px] lg:justify-self-end"
        >
          {/* Rotated Back Frame 1 (+5deg) */}
          <div
            aria-hidden="true"
            className="absolute inset-[10%_-6%_7%_8%] -z-20 rotate-[5deg] rounded-[40px] border border-pink-400/30 bg-[linear-gradient(135deg,rgba(244,114,182,0.14),transparent_45%),repeating-linear-gradient(-45deg,rgba(244,114,182,0.08)_0_1px,transparent_1px_12px)]"
          />

          {/* Rotated Back Frame 2 (-4deg) */}
          <div
            aria-hidden="true"
            className="absolute inset-[7%_7%_6%_-5%] -z-10 -rotate-[4deg] rounded-[40px] border border-white/20 dark:border-pink-300/15"
          />

          {/* Main 4/5 Rounded-[40px] Portrait Stage */}
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[40px] border border-pink-200/70 bg-[radial-gradient(circle_at_72%_24%,rgba(251,113,133,0.45)_0%,transparent_44%),linear-gradient(135deg,#f9d5e5_0%,#e899ba_52%,#4a1d3d_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22),0_30px_80px_rgba(219,39,119,0.22)] dark:border-pink-300/40 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),0_0_40px_rgba(244,114,182,0.22),0_34px_90px_rgba(0,0,0,0.6)]">
            {/* Inner Inset Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 z-10 rounded-[28px] border border-white/45"
            />
            {/* Subtle bottom gradient for floating card contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/35 via-transparent to-transparent"
            />

            <Image
              src="/images/zaiba-alam-hd.jpg"
              alt="Zaiba Alam — Senior React Native Developer"
              fill
              priority
              quality={100}
              sizes="(max-width: 1024px) 90vw, 440px"
              className="object-cover object-top contrast-[1.03] saturate-[1.04] transition-transform duration-700 scale-[1.03] group-hover:scale-[1.08]"
            />
          </div>

          {/* Floating Glass Name Card */}
          <div className="animate-float-card absolute bottom-10 -right-3 z-20 min-w-[215px] rounded-[20px] border border-pink-200/60 bg-gradient-to-br from-[#2d1226]/90 to-[#5b1840]/85 px-5 py-4 text-white shadow-[inset_0_1px_rgba(255,255,255,0.22),0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:-right-5">
            <div className="text-base font-black tracking-tight">
              {profileData.name}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-pink-200/90">
              {profileData.title}
            </div>
          </div>

          {/* 4 Floating Tech Cloud Pills */}
          <div className="hidden sm:block">
            <span className="animate-float-tag absolute top-10 -left-7 z-20 inline-flex min-h-[36px] items-center rounded-full border border-pink-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md">
              React Native
            </span>
            <span
              style={{ animationDelay: "0.7s" }}
              className="animate-float-tag absolute top-[26%] -right-6 z-20 inline-flex min-h-[36px] items-center rounded-full border border-pink-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md"
            >
              TypeScript
            </span>
            <span
              style={{ animationDelay: "1.2s" }}
              className="animate-float-tag absolute bottom-[28%] -left-9 z-20 inline-flex min-h-[36px] items-center rounded-full border border-pink-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md"
            >
              Android &amp; iOS
            </span>
            <span
              style={{ animationDelay: "1.7s" }}
              className="animate-float-tag absolute -bottom-4 right-6 z-20 inline-flex min-h-[36px] items-center rounded-full border border-pink-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md"
            >
              Redux Toolkit
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

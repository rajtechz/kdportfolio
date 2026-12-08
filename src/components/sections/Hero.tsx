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
      {/* Radial ambient glows (Emerald + Mint-Teal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_8%_10%,rgba(52,211,153,0.18),transparent_24rem),radial-gradient(circle_at_88%_14%,rgba(45,212,191,0.16),transparent_26rem),radial-gradient(circle_at_72%_88%,rgba(16,185,129,0.14),transparent_22rem)] dark:bg-[radial-gradient(circle_at_8%_10%,rgba(52,211,153,0.2),transparent_24rem),radial-gradient(circle_at_88%_14%,rgba(45,212,191,0.18),transparent_26rem),radial-gradient(circle_at_72%_88%,rgba(16,185,129,0.16),transparent_22rem)]"
      />

      {/* Masked grid + dot pattern */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 -z-10"
      />

      {/* Right edge decorative scanline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[14%] -right-px -z-10 hidden h-[240px] w-[110px] rounded-l-[34px] border border-r-0 border-emerald-400/20 opacity-50 [background:repeating-linear-gradient(0deg,rgba(52,211,153,0.16)_0_1px,transparent_1px_10px)] lg:block"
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
          <div className="inline-flex min-h-[36px] items-center gap-2.5 rounded-full border border-emerald-500/35 bg-secondary/75 px-4 py-1 text-xs font-bold tracking-wider text-foreground shadow-lg shadow-emerald-500/10 backdrop-blur-md">
            <span className="relative h-2.5 w-2.5 rounded-full bg-accent-violet shadow-[0_0_16px_var(--accent-violet)]">
              <span className="animate-status-pulse absolute -inset-1.5 rounded-full border border-emerald-400/60" />
            </span>
            <span>{profileData.hero.badge}</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="max-w-[600px] text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.3rem] lg:leading-[1.08]">
              {profileData.hero.heading}
              <span className="mt-3 block text-lg font-bold leading-snug text-accent-violet drop-shadow-[0_0_24px_rgba(52,211,153,0.28)] sm:text-2xl">
                React.js · React Native · MERN Stack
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
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={profileData.resumePath}
              download={profileData.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-secondary/75 px-5 py-3 text-sm font-bold text-foreground backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent-violet"
            >
              <Download className="h-4 w-4 text-accent-violet" />
              <span>Download Resume</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-secondary/50 px-5 py-3 text-sm font-semibold text-muted backdrop-blur-md transition-all hover:border-accent-violet/50 hover:text-foreground"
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
                className="rounded-2xl border border-emerald-500/20 bg-secondary/70 p-4 shadow-md shadow-emerald-500/5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-emerald-500/45"
              >
                <div className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-accent-violet">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Visual: Rotated Frames + Portrait Stage + Floating Pills */}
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
            className="absolute inset-[10%_-6%_7%_8%] -z-20 rotate-[5deg] rounded-[40px] border border-emerald-400/30 bg-[linear-gradient(135deg,rgba(52,211,153,0.14),transparent_45%),repeating-linear-gradient(-45deg,rgba(52,211,153,0.08)_0_1px,transparent_1px_12px)]"
          />

          {/* Rotated Back Frame 2 (-4deg) */}
          <div
            aria-hidden="true"
            className="absolute inset-[7%_7%_6%_-5%] -z-10 -rotate-[4deg] rounded-[40px] border border-slate-400/20 dark:border-emerald-300/15"
          />

          {/* Main 4/5 Rounded-[40px] Portrait Stage */}
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[40px] border border-emerald-200/80 bg-[radial-gradient(circle_at_72%_24%,rgba(52,211,153,0.45)_0%,transparent_44%),linear-gradient(135deg,#d1fae5_0%,#34d399_52%,#064e3b_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22),0_30px_80px_rgba(5,150,105,0.22)] dark:border-emerald-300/35 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),0_0_40px_rgba(52,211,153,0.22),0_34px_90px_rgba(0,0,0,0.6)]">
            {/* Inner Inset Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 z-10 rounded-[28px] border border-white/45"
            />
            {/* Subtle bottom gradient for floating card contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent"
            />

            <Image
              src={profileData.portraitPath}
              alt={`${profileData.name} — ${profileData.title}`}
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 90vw, 440px"
              className="object-cover object-top transition-transform duration-700 scale-[1.03] group-hover:scale-[1.08]"
            />
          </div>

          {/* Floating Glass Name Card */}
          <div className="animate-float-card absolute bottom-10 -right-3 z-20 min-w-[225px] rounded-[20px] border border-emerald-200/50 bg-gradient-to-br from-[#08221b]/92 to-[#0f3d32]/88 px-5 py-4 text-white shadow-[inset_0_1px_rgba(255,255,255,0.22),0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:-right-5">
            <div className="text-base font-black tracking-tight">
              {profileData.name}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-emerald-200/90">
              {profileData.title}
            </div>
          </div>

          {/* 4 Floating Tech Cloud Pills */}
          <div className="hidden sm:block">
            <span className="animate-float-tag absolute top-10 -left-7 z-20 inline-flex min-h-[36px] items-center rounded-full border border-emerald-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md">
              React.js
            </span>
            <span
              style={{ animationDelay: "0.7s" }}
              className="animate-float-tag absolute top-[26%] -right-6 z-20 inline-flex min-h-[36px] items-center rounded-full border border-emerald-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md"
            >
              React Native
            </span>
            <span
              style={{ animationDelay: "1.2s" }}
              className="animate-float-tag absolute bottom-[28%] -left-9 z-20 inline-flex min-h-[36px] items-center rounded-full border border-emerald-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md"
            >
              Node.js &amp; MongoDB
            </span>
            <span
              style={{ animationDelay: "1.7s" }}
              className="animate-float-tag absolute -bottom-4 right-6 z-20 inline-flex min-h-[36px] items-center rounded-full border border-emerald-400/40 bg-secondary/85 px-3.5 text-xs font-extrabold text-foreground shadow-lg backdrop-blur-md"
            >
              TypeScript
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

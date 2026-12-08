import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3.5 py-1 font-mono text-xs font-semibold text-accent-violet">
        404 — Page Not Found
      </span>

      <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        This route doesn&apos;t exist.
      </h1>

      <p className="mt-3 max-w-md text-base text-muted">
        The page you&apos;re looking for may have moved or is unavailable. Use
        the links below to navigate back.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
        >
          <Home className="h-4 w-4" />
          <span>Go Home</span>
        </Link>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-secondary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent-violet/50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>View Projects</span>
        </Link>
      </div>
    </section>
  );
}

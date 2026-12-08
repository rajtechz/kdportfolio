"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | {
      status: "error";
      message: string;
      unconfigured?: boolean;
      mailtoHref?: string;
    };

export function ContactForm() {
  const [submitState, setSubmitState] = React.useState<SubmitState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const buildMailtoHref = (values: ContactFormValues) => {
    const subject = encodeURIComponent(values.subject);
    const body = encodeURIComponent(
      `Hi Zaiba,\n\n${values.message}\n\nBest regards,\n${values.fullName}\n(${values.email})`
    );
    return `mailto:${profileData.social.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          status: "success",
          message:
            data.message ||
            "Thank you! Your message has been sent successfully.",
        });
        reset();
        return;
      }

      setSubmitState({
        status: "error",
        message:
          data.message ||
          "Unable to send message right now. Please try the email fallback below.",
        unconfigured: data.configured === false,
        mailtoHref: buildMailtoHref(values),
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while submitting the form. You can send an email directly instead.",
        mailtoHref: buildMailtoHref(values),
      });
    }
  };

  const inputBaseClass =
    "w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-accent-violet focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-border-subtle bg-secondary p-6 sm:p-8"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-foreground">Send a Message</h2>
        <p className="text-sm text-muted">
          Fill out the form below and I&apos;ll get back to you promptly.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
            className={cn(
              inputBaseClass,
              errors.fullName ? "border-rose-500" : "border-border-subtle"
            )}
          />
          {errors.fullName && (
            <p id="fullName-error" className="text-xs text-rose-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className={cn(
              inputBaseClass,
              errors.email ? "border-rose-500" : "border-border-subtle"
            )}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-rose-500">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="subject"
          className="block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Subject
        </label>
        <input
          id="subject"
          type="text"
          placeholder="Senior React Native Opportunity / Project Inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
          className={cn(
            inputBaseClass,
            errors.subject ? "border-rose-500" : "border-border-subtle"
          )}
        />
        {errors.subject && (
          <p id="subject-error" className="text-xs text-rose-500">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about the role, mobile app project, or timeline..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className={cn(
            inputBaseClass,
            "resize-y",
            errors.message ? "border-rose-500" : "border-border-subtle"
          )}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-rose-500">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitState.status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitState.message}</span>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="space-y-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="space-y-1">
              <p>{submitState.message}</p>
              {submitState.unconfigured && (
                <p className="font-mono text-xs opacity-90">
                  Setup: Add RESEND_API_KEY, CONTACT_FROM_EMAIL, and
                  CONTACT_TO_EMAIL in .env.local.
                </p>
              )}
            </div>
          </div>

          {submitState.mailtoHref && (
            <a
              href={submitState.mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-500/40 bg-background/80 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent-violet"
            >
              <Mail className="h-3.5 w-3.5 text-accent-violet" />
              <span>Open in Email App ({profileData.social.email})</span>
            </a>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitState.status === "loading"}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-violet/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitState.status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </button>

        <a
          href={`mailto:${profileData.social.email}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Or email directly</span>
        </a>
      </div>
    </form>
  );
}

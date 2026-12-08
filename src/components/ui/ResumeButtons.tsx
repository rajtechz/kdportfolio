import { Download, ExternalLink } from "lucide-react";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

interface ResumeButtonsProps {
  variant?: "default" | "compact" | "outline";
  showViewLink?: boolean;
  className?: string;
}

export function ResumeButtons({
  variant = "default",
  showViewLink = true,
  className,
}: ResumeButtonsProps) {
  const resumeHref = profileData.resumePath;

  return (
    <div className={cn("inline-flex flex-wrap items-center gap-2.5", className)}>
      <a
        href={resumeHref}
        download={profileData.resumeFileName}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all",
          variant === "compact"
            ? "border border-border-subtle bg-secondary px-3 py-1.5 text-xs text-foreground hover:border-accent-violet/50 hover:bg-tertiary"
            : variant === "outline"
              ? "border border-border-subtle bg-secondary/80 px-5 py-2.5 text-sm text-foreground hover:border-accent-violet/60 hover:bg-tertiary"
              : "bg-gradient-to-r from-accent-violet to-accent-blue px-5 py-2.5 text-sm text-white shadow-sm shadow-accent-violet/20 hover:opacity-95"
        )}
      >
        <Download className={variant === "compact" ? "h-3.5 w-3.5" : "h-4 w-4"} />
        <span>Download Resume</span>
      </a>

      {showViewLink && (
        <a
          href={resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-secondary/60 px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent-violet/40 hover:text-foreground"
        >
          <span>View Resume</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

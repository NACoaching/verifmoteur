import { ExternalLink } from "lucide-react";

interface AmazonButtonProps {
  href: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export function AmazonButton({
  href,
  label = "Voir sur Amazon.fr",
  size = "md",
  fullWidth = false,
}: AmazonButtonProps) {
  const sizeClass =
    size === "sm"
      ? "px-3.5 py-2 text-xs"
      : size === "lg"
        ? "px-6 py-3.5 text-base"
        : "px-4 py-2.5 text-sm";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 font-semibold text-white shadow-xs transition-colors hover:bg-amber-700 ${sizeClass} ${fullWidth ? "w-full" : ""}`}
    >
      <span>{label}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

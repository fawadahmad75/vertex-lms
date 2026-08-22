import type { ReactNode } from "react";

type BadgeVariant = "video" | "lesson" | "popular";

type BadgeProps = {
  variant: BadgeVariant;
  children: ReactNode;
};

const variantClasses: Record<BadgeVariant, string> = {
  video: "bg-primary-100 text-primary-500",
  lesson: "bg-indigo-50 text-indigo-600",
  popular: "bg-primary-100 text-primary-500",
};

/**
 * Renders styled content with a variant-specific badge appearance.
 *
 * @param variant - The visual variant applied to the badge
 * @param children - The content displayed inside the badge
 * @returns The rendered badge element
 */
export function Badge({ variant, children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-xs px-2 py-1 font-sans text-xs font-semibold uppercase tracking-wide ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}

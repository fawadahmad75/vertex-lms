import type { ReactNode } from "react";
import { BarChart2, Clock, FileText } from "lucide-react";

type CourseCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  level: string;
  duration: string;
  moduleCount: number;
  /** Tailwind classes for the icon tile (brand colour). */
  iconClassName?: string;
  href?: string;
};

/**
 * Renders course information in a styled card with optional navigation.
 *
 * @param iconClassName - Tailwind classes applied to the icon tile.
 * @param href - URL used to make the card clickable.
 * @returns A course card rendered as a link when `href` is provided, or as a non-clickable container otherwise.
 */
export function CourseCard({
  icon,
  title,
  description,
  level,
  duration,
  moduleCount,
  iconClassName = "bg-neutral-900 text-white",
  href,
}: CourseCardProps) {
  const content = (
    <>
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-md ${iconClassName}`}
      >
        {icon}
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-xl font-semibold text-neutral-900">{title}</h3>
        <p className="font-sans text-sm leading-6 text-neutral-500">{description}</p>
      </div>
      <div className="mt-auto flex items-center gap-4 border-t border-neutral-200 pt-4 font-sans text-xs text-neutral-500">
        <span className="flex items-center gap-1.5">
          <BarChart2 size={14} strokeWidth={1.75} />
          {level}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} strokeWidth={1.75} />
          {duration}
        </span>
        <span className="flex items-center gap-1.5">
          <FileText size={14} strokeWidth={1.75} />
          {moduleCount} modules
        </span>
      </div>
    </>
  );

  const className =
    "flex h-full w-full flex-col gap-6 rounded-md border border-neutral-200 bg-white p-6 shadow-sm transition-shadow";

  if (href) {
    // Plain anchor until course routes exist (Next typed routes).
    return (
      <a href={href} className={`${className} hover:shadow-md`}>
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

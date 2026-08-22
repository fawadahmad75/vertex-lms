import { ExternalLink, Play } from "lucide-react";
import { Badge } from "./Badge";

type LessonCardVideoProps = {
  variant: "video";
  title: string;
  description: string;
  lessonLabel: string;
  timestamp: string;
};

type LessonCardPlainProps = {
  variant: "lesson";
  title: string;
  description: string;
  moduleLabel: string;
};

type LessonCardProps = LessonCardVideoProps | LessonCardPlainProps;

/**
 * Renders a lesson card with variant-specific metadata and actions.
 *
 * @param props - The card content and variant-specific metadata.
 * @returns The rendered lesson card.
 */
export function LessonCard(props: LessonCardProps) {
  return (
    <div className="flex w-full flex-col gap-3 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
      <Badge variant={props.variant}>{props.variant}</Badge>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-base font-semibold text-neutral-900">{props.title}</h3>
        <p className="font-sans text-sm text-neutral-500">{props.description}</p>
      </div>

      {props.variant === "video" ? (
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs text-neutral-500">
            {props.lessonLabel} &middot; {props.timestamp}
          </span>
          <button className="flex items-center gap-1 font-sans text-xs font-medium text-primary-500 hover:text-primary-400">
            <Play size={14} strokeWidth={2} fill="currentColor" />
            Watch from {props.timestamp}
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs text-neutral-500">{props.moduleLabel}</span>
          <button className="flex items-center gap-1 font-sans text-xs font-medium text-primary-500 hover:text-primary-400">
            View lesson
            <ExternalLink size={14} strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  );
}

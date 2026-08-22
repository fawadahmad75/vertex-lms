import { Star } from "lucide-react";

/**
 * Renders an announcement about new courses and lessons added each week.
 */
export function UpdateNote() {
  return (
    <div className="flex items-center gap-4 px-6 sm:px-10">
      <span className="h-px flex-1 bg-neutral-200" />
      <Star size={20} strokeWidth={1.5} className="shrink-0 text-primary-500" />
      <span className="font-sans text-sm text-neutral-700 sm:text-[15px]">
        New courses and lessons added every week.
      </span>
      <span className="hidden flex-1 sm:block" />
    </div>
  );
}

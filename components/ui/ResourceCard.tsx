import { ExternalLink, FileText } from "lucide-react";

type ResourceCardProps = {
  title: string;
  description: string;
  format: string;
  size: string;
};

/**
 * Displays a resource's title, description, format, and size in a bordered card.
 *
 * @param title - The resource title
 * @param description - A brief description of the resource
 * @param format - The resource file format
 * @param size - The resource size
 */
export function ResourceCard({ title, description, format, size }: ResourceCardProps) {
  return (
    <div className="flex w-full items-start gap-3 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-neutral-100 text-neutral-700">
        <FileText size={18} strokeWidth={2} />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-display text-sm font-semibold text-neutral-900">{title}</h3>
        <p className="font-sans text-sm text-neutral-500">{description}</p>
        <span className="font-sans text-xs text-neutral-500">
          {format} &middot; {size}
        </span>
      </div>
      <ExternalLink size={16} strokeWidth={2} className="shrink-0 text-neutral-500" />
    </div>
  );
}

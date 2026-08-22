import { CheckCircle2, Circle, Lock, PlayCircle } from "lucide-react";

type Status = "in-progress" | "completed" | "now-playing" | "locked";

const config: Record<Status, { label: string; icon: typeof Circle; iconClassName: string }> = {
  "in-progress": { label: "In Progress", icon: Circle, iconClassName: "text-neutral-500" },
  completed: { label: "Completed", icon: CheckCircle2, iconClassName: "text-green-500" },
  "now-playing": { label: "Now Playing", icon: PlayCircle, iconClassName: "text-primary-500" },
  locked: { label: "Locked", icon: Lock, iconClassName: "text-neutral-300" },
};

type StatusIndicatorProps = {
  status: Status;
};

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const { label, icon: StatusIcon, iconClassName } = config[status];

  return (
    <span className="inline-flex items-center gap-1.5 font-sans text-sm text-neutral-700">
      <StatusIcon size={16} strokeWidth={2} className={iconClassName} />
      {label}
    </span>
  );
}

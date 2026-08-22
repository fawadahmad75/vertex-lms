type ProgressBarProps = {
  percent: number;
  showLabel?: boolean;
};

export function ProgressBar({ percent, showLabel = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className="flex w-full items-center gap-3">
      <div className="h-1.5 w-full rounded-full bg-neutral-200">
        <div
          className="h-1.5 rounded-full bg-primary-500"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="shrink-0 font-sans text-xs text-neutral-500">
          {clamped}% complete
        </span>
      )}
    </div>
  );
}

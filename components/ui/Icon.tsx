import type { LucideIcon } from "lucide-react";

type IconProps = {
  icon: LucideIcon;
  filled?: boolean;
  size?: number;
  className?: string;
};

export function Icon({ icon: LucideIconComponent, filled = false, size = 24, className = "" }: IconProps) {
  return (
    <LucideIconComponent
      size={size}
      strokeWidth={2}
      fill={filled ? "currentColor" : "none"}
      className={className}
      aria-hidden="true"
    />
  );
}

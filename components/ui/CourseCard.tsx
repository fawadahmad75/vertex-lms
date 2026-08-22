import type { ReactNode } from "react";
import { BarChart2, Clock, Layers } from "lucide-react";

type CourseCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  level: string;
  duration: string;
  moduleCount: number;
};

export function CourseCard({
  icon,
  title,
  description,
  level,
  duration,
  moduleCount,
}: CourseCardProps) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-neutral-900 text-white">
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-sans text-base font-semibold text-neutral-900">{title}</h3>
        <p className="font-sans text-sm text-neutral-500">{description}</p>
      </div>
      <div className="flex items-center gap-4 font-sans text-xs text-neutral-500">
        <span className="flex items-center gap-1">
          <BarChart2 size={14} strokeWidth={2} />
          {level}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={14} strokeWidth={2} />
          {duration}
        </span>
        <span className="flex items-center gap-1">
          <Layers size={14} strokeWidth={2} />
          {moduleCount} modules
        </span>
      </div>
    </div>
  );
}

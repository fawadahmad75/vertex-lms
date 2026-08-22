import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className = "", children, ...props }: SelectProps) {
  return (
    <div
      className={`relative flex h-11 w-full items-center rounded-md border border-neutral-200 bg-white px-4 text-sm text-neutral-900 focus-within:border-primary-400 ${className}`}
    >
      <select
        className="w-full appearance-none bg-transparent font-sans text-sm text-neutral-900 focus:outline-none"
        {...props}
      >
        {children}
      </select>
      <ChevronDown size={18} strokeWidth={2} className="pointer-events-none shrink-0 text-neutral-500" />
    </div>
  );
}

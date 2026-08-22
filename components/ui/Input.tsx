import type { InputHTMLAttributes } from "react";
import { Search } from "lucide-react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  shortcut?: string;
};

export function Input({ shortcut, className = "", ...props }: InputProps) {
  return (
    <div
      className={`flex h-11 w-full items-center gap-2 rounded-md border border-neutral-200 bg-white px-4 text-sm text-neutral-900 focus-within:border-primary-400 ${className}`}
    >
      <Search size={18} strokeWidth={2} className="shrink-0 text-neutral-500" />
      <input
        className="w-full bg-transparent font-sans text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
        {...props}
      />
      {shortcut && (
        <span className="shrink-0 rounded-xs border border-neutral-200 px-1.5 py-0.5 font-sans text-xs text-neutral-500">
          {shortcut}
        </span>
      )}
    </div>
  );
}

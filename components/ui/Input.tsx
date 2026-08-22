import type { InputHTMLAttributes } from "react";
import { Search } from "lucide-react";

type InputSize = "md" | "lg";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  shortcut?: string;
  size?: InputSize;
};

const wrapperSizeClasses: Record<InputSize, string> = {
  md: "h-11 gap-2 px-4",
  lg: "h-[72px] gap-4 px-6",
};

const inputSizeClasses: Record<InputSize, string> = {
  md: "text-sm",
  lg: "text-base sm:text-lg",
};

/**
 * Renders a styled search input with optional size and keyboard shortcut display.
 *
 * @param shortcut - Optional keyboard shortcut text shown beside the input
 * @param size - Controls the input's medium or large dimensions
 * @returns The styled search input element
 */
export function Input({ shortcut, size = "md", className = "", ...props }: InputProps) {
  return (
    <div
      className={`flex w-full items-center rounded-md border border-neutral-200 bg-white text-neutral-900 focus-within:border-primary-400 ${wrapperSizeClasses[size]} ${className}`}
    >
      <Search
        size={size === "lg" ? 22 : 18}
        strokeWidth={1.75}
        className="shrink-0 text-neutral-500"
      />
      <input
        className={`w-full bg-transparent font-sans text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${inputSizeClasses[size]}`}
        {...props}
      />
      {shortcut && (
        <span className="shrink-0 rounded-xs border border-neutral-200 px-2 py-1 font-sans text-xs text-neutral-500">
          {shortcut}
        </span>
      )}
    </div>
  );
}

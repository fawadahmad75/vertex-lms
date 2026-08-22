import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ExternalLink, Play } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const baseClasses =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 font-sans text-sm font-medium transition-colors disabled:cursor-not-allowed";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-400 disabled:bg-primary-200 disabled:text-white",
  secondary:
    "border border-primary-500 bg-white text-primary-500 hover:bg-primary-100 disabled:border-neutral-200 disabled:text-neutral-300",
  tertiary:
    "bg-transparent px-3 text-neutral-900 hover:text-primary-500 disabled:text-neutral-300",
  text: "bg-transparent px-3 text-neutral-900 hover:text-primary-500 disabled:text-neutral-300",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
      {variant === "tertiary" && <ExternalLink size={16} strokeWidth={2} />}
      {variant === "text" && <Play size={16} strokeWidth={2} fill="currentColor" />}
    </button>
  );
}

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ExternalLink, Play } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
type ButtonSize = "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render as a link instead of a button (for navigation actions). */
  href?: string;
  children: ReactNode;
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium transition-colors disabled:cursor-not-allowed";

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-11 px-4 text-sm",
  lg: "h-14 px-7 text-base",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-400 disabled:bg-primary-200 disabled:text-white",
  secondary:
    "border border-primary-500 bg-white text-primary-500 hover:bg-primary-100 disabled:border-neutral-200 disabled:text-neutral-300",
  tertiary:
    "bg-transparent text-neutral-900 hover:text-primary-500 disabled:text-neutral-300",
  text: "bg-transparent text-neutral-900 hover:text-primary-500 disabled:text-neutral-300",
};

/**
 * Renders a styled button or link with optional variant-specific decoration.
 *
 * @param variant - The visual style to apply.
 * @param size - The button size.
 * @param href - The destination that causes the component to render an anchor.
 * @returns A styled anchor when `href` is provided; otherwise, a styled button.
 */
export function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
  const decoration = (
    <>
      {variant === "tertiary" && <ExternalLink size={16} strokeWidth={2} />}
      {variant === "text" && <Play size={16} strokeWidth={2} fill="currentColor" />}
    </>
  );

  if (href) {
    // Plain anchor until these routes exist (Next typed routes).
    return (
      <a href={href} className={classes}>
        {children}
        {decoration}
      </a>
    );
  }

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
      {decoration}
    </button>
  );
}

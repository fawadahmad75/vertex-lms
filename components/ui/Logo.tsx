type LogoProps = {
  size?: number;
  className?: string;
};

/**
 * Renders the Vertex chevron mark.
 *
 * @param size - The mark's width in pixels.
 * @param className - Additional CSS class names applied to the mark.
 * @returns The Vertex mark as an SVG element.
 */
export function Logo({ size = 28, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size * (30 / 32)}
      viewBox="0 0 32 30"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M1.5 1.5 L16 28.5 L30.5 1.5 Z" fill="var(--primary-500)" />
      <path d="M9.5 1.5 L16 13.5 L22.5 1.5 Z" fill="#C2410C" />
    </svg>
  );
}

/**
 * Renders the Vertex logo alongside its wordmark text.
 *
 * @param className - Additional CSS classes applied to the wordmark container
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <Logo />
      <span className="font-sans text-lg font-semibold tracking-tight text-neutral-900">
        Vertex
      </span>
    </span>
  );
}

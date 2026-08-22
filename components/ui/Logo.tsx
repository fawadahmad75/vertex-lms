type LogoProps = {
  size?: number;
  className?: string;
};

/** The Vertex mark: an orange chevron with a darker inner notch. */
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

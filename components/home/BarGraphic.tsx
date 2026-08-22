/** Decorative bar-chart motif that fades out at the foot of the page. */
const bars = [42, 78, 55, 96, 64, 88, 0, 0, 70, 100, 58, 84, 46];

/**
 * Renders a decorative, accessibility-hidden bar-chart graphic.
 */
export function BarGraphic() {
  return (
    <div
      aria-hidden="true"
      className="flex h-32 items-end gap-3 overflow-hidden px-6 sm:h-44 sm:gap-4 sm:px-10"
    >
      {bars.map((height, index) => (
        <div
          key={index}
          className="flex-1 bg-gradient-to-b from-primary-400/80 to-transparent"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

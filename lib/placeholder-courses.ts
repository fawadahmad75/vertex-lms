/**
 * Placeholder catalog data for the home page.
 *
 * This is the seam for the future Sanity query: a later task replaces this module
 * with a server-side GROQ fetch returning the same shape.
 */
export type PlaceholderCourse = {
  slug: string;
  title: string;
  summary: string;
  level: string;
  duration: string;
  moduleCount: number;
  /** Monogram shown in the card's icon tile until real course artwork exists. */
  monogram: string;
  /** Tailwind classes for the icon tile's brand colour. */
  iconClassName: string;
};

export const placeholderCourses: PlaceholderCourse[] = [
  {
    slug: "nextjs-for-production",
    title: "Next.js for Production",
    summary: "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    moduleCount: 12,
    monogram: "N",
    iconClassName: "bg-neutral-900 text-white",
  },
  {
    slug: "docker-essentials",
    title: "Docker Essentials",
    summary: "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    moduleCount: 8,
    monogram: "D",
    iconClassName: "bg-[#1D63ED] text-white",
  },
  {
    slug: "typescript-deep-dive",
    title: "TypeScript Deep Dive",
    summary: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    moduleCount: 10,
    monogram: "TS",
    iconClassName: "bg-[#3178C6] text-white",
  },
];

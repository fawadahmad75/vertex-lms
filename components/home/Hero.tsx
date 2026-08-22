import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

/**
 * Renders the landing-page hero section with course navigation and a learning search field.
 *
 * @returns The hero section content
 */
export function Hero() {
  return (
    <section className="flex flex-col items-center px-6 pt-16 pb-20 text-center sm:px-10 sm:pt-20 sm:pb-24">
      <span className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-500">
        Intelligent Learning
      </span>

      <h1 className="mt-10 max-w-3xl font-display text-4xl leading-[1.12] font-bold text-neutral-900 sm:text-5xl lg:text-[64px]">
        Search your learning
        <br />
        in plain English.
      </h1>

      <p className="mt-8 max-w-lg font-sans text-base leading-8 text-neutral-700 sm:text-lg">
        Vertex understands what you want to learn and finds the exact lessons across all your
        courses.
      </p>

      <Button href="/courses" size="lg" className="mt-10 shadow-md">
        Explore Courses
        <ArrowRight size={18} strokeWidth={2} />
      </Button>

      {/* Presentational for now — the search results page is a later task. */}
      <div className="mt-12 w-full max-w-[745px]">
        <Input
          size="lg"
          shortcut="⌘ K"
          placeholder="Ask anything about your learning..."
          aria-label="Search your learning"
        />
      </div>
    </section>
  );
}

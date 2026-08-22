import { ArrowRight } from "lucide-react";
import { CourseCard } from "@/components/ui/CourseCard";
import { placeholderCourses } from "@/lib/placeholder-courses";

/**
 * Renders the all-courses section with navigation and course cards.
 */
export function CourseGrid() {
  return (
    <section className="px-6 pt-14 pb-16 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold text-neutral-900 sm:text-[28px]">
          All Courses
        </h2>
        {/* Plain anchor until /courses exists (Next typed routes). */}
        <a
          href="/courses"
          className="flex items-center gap-2 font-sans text-sm text-primary-500 transition-colors hover:text-primary-400"
        >
          View all courses
          <ArrowRight size={16} strokeWidth={2} />
        </a>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {placeholderCourses.map((course) => (
          <CourseCard
            key={course.slug}
            href={`/courses/${course.slug}`}
            icon={
              <span className="font-sans text-2xl font-bold tracking-tight">
                {course.monogram}
              </span>
            }
            iconClassName={course.iconClassName}
            title={course.title}
            description={course.summary}
            level={course.level}
            duration={course.duration}
            moduleCount={course.moduleCount}
          />
        ))}
      </div>
    </section>
  );
}

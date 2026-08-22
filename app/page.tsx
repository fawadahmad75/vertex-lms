import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/home/Hero";
import { CourseGrid } from "@/components/home/CourseGrid";
import { UpdateNote } from "@/components/home/UpdateNote";
import { BarGraphic } from "@/components/home/BarGraphic";

export default function Home() {
  return (
    <div className="bg-hatch min-h-full w-full bg-surface-page">
      <div className="mx-auto flex min-h-full w-full max-w-[1200px] flex-col border-x border-neutral-200 bg-surface-panel">
        <Navbar
          links={[
            { label: "Courses", href: "/courses" },
            { label: "My Learning", href: "/my-learning" },
          ]}
          showActions
        />

        <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col">
          <Hero />
          <div className="border-t border-neutral-200" />
          <CourseGrid />
          <UpdateNote />
          <BarGraphic />
        </main>
      </div>
    </div>
  );
}

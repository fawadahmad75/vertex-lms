import type { ReactNode } from "react";
import {
  Bell,
  Search,
  Play,
  FileText,
  Bookmark,
  BarChart2,
  Clock,
  User,
  ChevronRight,
  Eye,
  Grid3x3,
  Target,
  Accessibility,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CourseCard } from "@/components/ui/CourseCard";
import { LessonCard } from "@/components/ui/LessonCard";
import { ResourceCard } from "@/components/ui/ResourceCard";
import { Navbar } from "@/components/ui/Navbar";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pagination } from "@/components/ui/Pagination";

/**
 * Renders a bordered design-system section with a numbered heading and content.
 *
 * @param number - The section number displayed before the heading
 * @param title - The section heading
 * @param children - The content rendered inside the section
 */
function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="font-sans text-xs font-semibold text-primary-500">{number}</span>
        <h2 className="font-sans text-xs font-semibold uppercase tracking-wide text-neutral-500">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

/**
 * Displays a color swatch with its name and hexadecimal label.
 *
 * @param hex - The color value used for the swatch background
 * @param label - The color value label displayed below the swatch
 * @param name - The color name displayed below the swatch
 */
function ColorSwatch({ hex, label, name }: { hex: string; label: string; name: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-16 w-full rounded-sm border border-neutral-100"
        style={{ backgroundColor: hex }}
      />
      <div className="font-sans text-xs text-neutral-700">{name}</div>
      <div className="font-sans text-xs text-neutral-500">{label}</div>
    </div>
  );
}

const typeScale = [
  { style: "Display 1", font: "Playfair Display", size: "48 / 56", weight: "Bold", use: "Page titles" },
  { style: "Display 2", font: "Playfair Display", size: "36 / 44", weight: "Bold", use: "Section titles" },
  { style: "Heading 1", font: "Inter", size: "28 / 36", weight: "Semi Bold", use: "Card titles" },
  { style: "Heading 2", font: "Inter", size: "22 / 30", weight: "Semi Bold", use: "Sub section" },
  { style: "Heading 3", font: "Inter", size: "18 / 26", weight: "Medium", use: "Small titles" },
  { style: "Body Large", font: "Inter", size: "16 / 24", weight: "Regular", use: "Body copy" },
  { style: "Body", font: "Inter", size: "14 / 20", weight: "Regular", use: "Supporting text" },
  { style: "Small", font: "Inter", size: "12 / 16", weight: "Regular", use: "Captions, meta" },
];

const spacingScale = [
  { px: 4, rem: "0.25rem" },
  { px: 8, rem: "0.5rem" },
  { px: 12, rem: "0.75rem" },
  { px: 16, rem: "1rem" },
  { px: 24, rem: "1.5rem" },
  { px: 32, rem: "2rem" },
  { px: 40, rem: "2.5rem" },
  { px: 48, rem: "3rem" },
  { px: 64, rem: "4rem" },
];

const outlineIcons = [Bell, Search, Play, FileText, Bookmark, BarChart2, Clock, User, ChevronRight];

/**
 * Renders the Vertex design system showcase page.
 */
export default function Home() {
  return (
    <div className="flex min-h-full flex-col gap-6 bg-neutral-50 p-6">
      {/* Header */}
      <header className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary-500 font-display text-sm font-bold text-white">
            V
          </div>
          <span className="font-sans text-base font-semibold text-neutral-900">Vertex</span>
        </div>
        <h1 className="font-display text-display-1 font-bold text-neutral-900">Design System</h1>
        <p className="max-w-lg font-sans text-body-lg text-neutral-500">
          A unified design language for Vertex learning platform. Clean, modern and focused on
          clarity, consistency and intuitive learning experiences.
        </p>
        <span className="font-sans text-xs uppercase tracking-wide text-neutral-500">
          Version 1.0 &middot; May 2025
        </span>
      </header>

      {/* Grid: Colors + Typography/Type scale */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Section number="01" title="Colors">
          <div>
            <h3 className="mb-3 font-sans text-sm font-medium text-neutral-700">Primary</h3>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              <ColorSwatch hex="#F97316" name="Primary 500" label="#F97316" />
              <ColorSwatch hex="#FB923C" name="Primary 400" label="#FB923C" />
              <ColorSwatch hex="#FDBA74" name="Primary 300" label="#FDBA74" />
              <ColorSwatch hex="#FED7AA" name="Primary 200" label="#FED7AA" />
              <ColorSwatch hex="#FFEEE5" name="Primary 100" label="#FFEEE5" />
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-sans text-sm font-medium text-neutral-700">Neutral</h3>
            <div className="grid grid-cols-4 gap-3">
              <ColorSwatch hex="#0F172A" name="Neutral 900" label="#0F172A" />
              <ColorSwatch hex="#334155" name="Neutral 700" label="#334155" />
              <ColorSwatch hex="#64748B" name="Neutral 500" label="#64748B" />
              <ColorSwatch hex="#CBD5E1" name="Neutral 300" label="#CBD5E1" />
              <ColorSwatch hex="#E2E8F0" name="Neutral 200" label="#E2E8F0" />
              <ColorSwatch hex="#F1F5F9" name="Neutral 100" label="#F1F5F9" />
              <ColorSwatch hex="#FAFAFC" name="Neutral 50" label="#FAFAFC" />
              <ColorSwatch hex="#FFFFFF" name="White" label="#FFFFFF" />
            </div>
          </div>
        </Section>

        <div className="flex flex-col gap-6">
          <Section number="02" title="Typography">
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-display text-4xl font-bold text-neutral-900">Ag</p>
                <p className="font-sans text-sm text-neutral-900">Playfair Display</p>
                <p className="font-sans text-xs text-neutral-500">Elegant &middot; Readable &middot; Timeless</p>
              </div>
              <div>
                <p className="font-sans text-4xl font-bold text-neutral-900">Ag</p>
                <p className="font-sans text-sm text-neutral-900">Inter</p>
                <p className="font-sans text-xs text-neutral-500">Clean &middot; Modern &middot; Highly legible</p>
              </div>
            </div>
          </Section>

          <Section number="03" title="Type Scale">
            <table className="w-full border-collapse font-sans text-sm">
              <thead>
                <tr className="border-b border-neutral-200 text-left text-xs text-neutral-500">
                  <th className="py-2 font-medium">Style</th>
                  <th className="py-2 font-medium">Font</th>
                  <th className="py-2 font-medium">Size / Line Height</th>
                  <th className="py-2 font-medium">Weight</th>
                  <th className="py-2 font-medium">Use</th>
                </tr>
              </thead>
              <tbody>
                {typeScale.map((row) => (
                  <tr key={row.style} className="border-b border-neutral-100 last:border-0">
                    <td className="py-2 font-semibold text-neutral-900">{row.style}</td>
                    <td className="py-2 text-neutral-700">{row.font}</td>
                    <td className="py-2 text-neutral-700">{row.size}</td>
                    <td className="py-2 text-neutral-700">{row.weight}</td>
                    <td className="py-2 text-neutral-500">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>
        </div>
      </div>

      {/* Grid: Spacing + Radius/Shadows */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Section number="04" title="Spacing System">
          <p className="font-sans text-xs text-neutral-500">Base unit: 4px</p>
          <div className="flex items-end gap-4">
            {spacingScale.map((s) => (
              <div key={s.px} className="flex flex-col items-center gap-2">
                <div
                  className="rounded-xs bg-primary-200"
                  style={{ width: Math.max(s.px, 8), height: Math.max(s.px, 8) }}
                />
                <span className="font-sans text-xs text-neutral-700">{s.px}</span>
                <span className="font-sans text-[10px] text-neutral-500">{s.rem}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section number="05" title="Radius & Shadows">
          <div>
            <h3 className="mb-3 font-sans text-sm font-medium text-neutral-700">Radius</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { label: "4px (xs)", radius: "var(--radius-xs)" },
                { label: "8px (sm)", radius: "var(--radius-sm)" },
                { label: "12px (md)", radius: "var(--radius-md)" },
                { label: "16px (lg)", radius: "var(--radius-lg)" },
                { label: "24px (xl)", radius: "var(--radius-xl)" },
                { label: "Full (circle)", radius: "var(--radius-full)" },
              ].map((r) => (
                <div key={r.label} className="flex flex-col items-center gap-2">
                  <div
                    className="h-12 w-12 border border-neutral-200 bg-neutral-50"
                    style={{ borderRadius: r.radius }}
                  />
                  <span className="font-sans text-xs text-neutral-500">{r.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-sans text-sm font-medium text-neutral-700">Shadows</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Sm", shadow: "shadow-sm", desc: "0 1px 2px 0" },
                { label: "Md", shadow: "shadow-md", desc: "0 4px 12px -2px" },
                { label: "Lg", shadow: "shadow-lg", desc: "0 12px 24px -4px" },
                { label: "Xl", shadow: "shadow-xl", desc: "0 20px 40px -8px" },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`flex h-16 flex-col items-center justify-center rounded-sm bg-white ${s.shadow}`}
                >
                  <span className="font-sans text-xs font-medium text-neutral-900">{s.label}</span>
                  <span className="font-sans text-[10px] text-neutral-500">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* Grid: Icons + Buttons + Inputs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Section number="06" title="Icons">
          <div>
            <h3 className="mb-3 font-sans text-sm font-medium text-neutral-700">Outline Style</h3>
            <div className="flex flex-wrap gap-3">
              {outlineIcons.map((IconComp, i) => (
                <IconComp key={i} size={24} strokeWidth={2} className="text-neutral-700" />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-sans text-sm font-medium text-neutral-700">Filled Style</h3>
            <div className="flex flex-wrap gap-3">
              {outlineIcons.map((IconComp, i) => (
                <IconComp key={i} size={24} strokeWidth={2} fill="currentColor" className="text-neutral-700" />
              ))}
            </div>
          </div>
          <ul className="flex flex-col gap-1 font-sans text-xs text-neutral-500">
            <li>&bull; 24x24px grid</li>
            <li>&bull; 2px stroke width (outline)</li>
            <li>&bull; Rounded line caps</li>
            <li>&bull; Consistent optical balance</li>
          </ul>
        </Section>

        <Section number="07" title="Buttons">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Get Started</Button>
              <Button variant="secondary">Explore Courses</Button>
              <Button variant="tertiary">View Lesson</Button>
              <Button variant="text">Watch Video</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3 opacity-60">
              <Button variant="primary" disabled>
                Get Started
              </Button>
              <Button variant="secondary" disabled>
                Explore Courses
              </Button>
              <Button variant="tertiary" disabled>
                View Lesson
              </Button>
              <Button variant="text" disabled>
                Watch Video
              </Button>
            </div>
          </div>
          <ul className="flex flex-col gap-1 font-sans text-xs text-neutral-500">
            <li>&bull; Height: 44px (default)</li>
            <li>&bull; Padding: 0 16px (lg), 0 12px (md)</li>
            <li>&bull; Radius: 12px</li>
            <li>&bull; Font: Inter Medium (14-16px)</li>
          </ul>
        </Section>

        <Section number="08" title="Inputs">
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="mb-2 font-sans text-sm font-medium text-neutral-700">Search / Text Input</h3>
              <Input placeholder="Search anything..." shortcut="⌘K" />
            </div>
            <div>
              <h3 className="mb-2 font-sans text-sm font-medium text-neutral-700">Select</h3>
              <Select defaultValue="Most Relevant">
                <option>Most Relevant</option>
                <option>Newest</option>
                <option>Popular</option>
              </Select>
            </div>
          </div>
          <ul className="flex flex-col gap-1 font-sans text-xs text-neutral-500">
            <li>&bull; Height: 44px</li>
            <li>&bull; Radius: 12px</li>
            <li>&bull; Border: 1px solid #E2E8F0</li>
            <li>&bull; Padding: 0 16px</li>
            <li>&bull; Focus: Border color #FB923C</li>
          </ul>
        </Section>
      </div>

      {/* Grid: Badges + Status + Progress */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Section number="09" title="Badges / Tags">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-16 font-sans text-xs text-neutral-500">Video</span>
              <Badge variant="video">VIDEO</Badge>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-16 font-sans text-xs text-neutral-500">Lesson</span>
              <Badge variant="lesson">LESSON</Badge>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-16 font-sans text-xs text-neutral-500">Popular</span>
              <Badge variant="popular">POPULAR</Badge>
            </div>
          </div>
        </Section>

        <Section number="10" title="Status / Indicators">
          <div className="flex flex-col gap-3">
            <StatusIndicator status="in-progress" />
            <StatusIndicator status="completed" />
            <StatusIndicator status="now-playing" />
            <StatusIndicator status="locked" />
          </div>
        </Section>

        <Section number="11" title="Progress Bar">
          <ProgressBar percent={35} />
        </Section>
      </div>

      {/* Cards */}
      <Section number="12" title="Cards">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-medium text-neutral-700">Course Card</span>
            <CourseCard
              icon={<span className="font-sans text-sm font-bold">N</span>}
              title="Next.js for Production"
              description="Build scalable, high-performance web applications with Next.js."
              level="Intermediate"
              duration="18h 24m"
              moduleCount={12}
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-medium text-neutral-700">Lesson Card (Video)</span>
            <LessonCard
              variant="video"
              title="Data Fetching in Server Components"
              description="Learn how to fetch data on the server using async/await and Next.js best practices."
              lessonLabel="Lesson 5.1"
              timestamp="12:45"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-medium text-neutral-700">Lesson Card (Lesson)</span>
            <LessonCard
              variant="lesson"
              title="Data Fetching & Caching"
              description="Explore different data fetching methods in Next.js and how to cache and revalidate data for optimal performance."
              moduleLabel="Module 5"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-medium text-neutral-700">Resource Card</span>
            <ResourceCard
              title="Caching and Revalidation Guide"
              description="Deep dive into Next.js caching strategies."
              format="PDF"
              size="1.2 MB"
            />
          </div>
        </div>
      </Section>

      {/* Navigation */}
      <Section number="13" title="Navigation">
        <div className="flex flex-col gap-4">
          <Navbar links={[{ label: "Courses", href: "#" }, { label: "My Learning", href: "#" }]} />
          <Breadcrumbs
            items={[
              { label: "All Courses", href: "#" },
              { label: "Next.js for Production", href: "#" },
              { label: "Data Fetching & Caching" },
            ]}
          />
          <Pagination totalPages={8} />
        </div>
      </Section>

      {/* Principles */}
      <Section number="14" title="Principles">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Eye size={20} strokeWidth={2} className="text-neutral-700" />
            <span className="font-sans text-sm font-semibold text-neutral-900">Clarity First</span>
            <p className="font-sans text-xs text-neutral-500">Every element should communicate clearly.</p>
          </div>
          <div className="flex flex-col gap-2">
            <Grid3x3 size={20} strokeWidth={2} className="text-neutral-700" />
            <span className="font-sans text-sm font-semibold text-neutral-900">Consistency</span>
            <p className="font-sans text-xs text-neutral-500">
              Use components and patterns consistently across the platform.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Target size={20} strokeWidth={2} className="text-neutral-700" />
            <span className="font-sans text-sm font-semibold text-neutral-900">Focus &amp; Calm</span>
            <p className="font-sans text-xs text-neutral-500">Remove noise and help learners focus on what matters.</p>
          </div>
          <div className="flex flex-col gap-2">
            <Accessibility size={20} strokeWidth={2} className="text-neutral-700" />
            <span className="font-sans text-sm font-semibold text-neutral-900">Accessible</span>
            <p className="font-sans text-xs text-neutral-500">Design with accessibility and inclusion in mind.</p>
          </div>
        </div>
      </Section>
    </div>
  );
}

import Link from "next/link";
import { Bell } from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Logo } from "./Logo";
import { Button } from "./Button";

type NavLink = {
  label: string;
  href: string;
};

type NavbarProps = {
  links: NavLink[];
  /** Render the notification bell and account controls on the right. */
  showActions?: boolean;
};

export function Navbar({ links, showActions = false }: NavbarProps) {
  return (
    <nav className="w-full border-b border-neutral-200">
      <div className="mx-auto flex w-full max-w-[1120px] items-center gap-6 px-6 py-4 sm:px-10 sm:py-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Logo />
          <span className="font-sans text-lg font-semibold tracking-tight text-neutral-900">
            Vertex
          </span>
        </Link>

        <ul className="flex items-center gap-5 sm:ml-8 sm:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              {/* Plain anchors until these routes exist (Next typed routes). */}
              <a
                href={link.href}
                className="font-sans text-sm text-neutral-700 transition-colors hover:text-primary-500 sm:text-[15px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {showActions && (
          <div className="ml-auto flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              aria-label="Notifications"
              className="text-neutral-700 transition-colors hover:text-primary-500"
            >
              <Bell size={22} strokeWidth={1.75} />
            </button>
            <Show when="signed-out">
              <div className="flex items-center gap-2 sm:gap-3">
                <SignInButton mode="modal">
                  <Button variant="secondary">Sign in</Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button variant="primary">Sign up</Button>
                </SignUpButton>
              </div>
            </Show>
            <Show when="signed-in">
              <UserButton
                appearance={{
                  elements: { avatarBox: "h-11 w-11" },
                }}
              />
            </Show>
          </div>
        )}
      </div>
    </nav>
  );
}

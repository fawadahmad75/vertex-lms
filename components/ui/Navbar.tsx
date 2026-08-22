type NavLink = {
  label: string;
  href: string;
};

type NavbarProps = {
  links: NavLink[];
};

export function Navbar({ links }: NavbarProps) {
  return (
    <nav className="flex w-full items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary-500 font-display text-sm font-bold text-white">
          V
        </div>
        <span className="font-sans text-base font-semibold text-neutral-900">Vertex</span>
      </div>
      <ul className="flex items-center gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="font-sans text-sm text-neutral-700 hover:text-primary-500"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

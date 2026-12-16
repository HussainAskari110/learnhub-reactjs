const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ portfolioName }) {
  return (
    <header className="sticky top-0 z-20 border-b border-teal-950/10 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8"
      >
        <a
          className="text-lg font-extrabold tracking-tight text-teal-950 sm:text-xl"
          href="#home"
        >
          {portfolioName}
          <span className="text-yellow-500">.</span>
        </a>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600 sm:gap-x-7">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a
                className="transition-colors hover:text-teal-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

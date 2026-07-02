import { ShieldCheck } from "lucide-react";

const navItems = [
  { href: "#coverage", label: "Что входит" },
  { href: "#cases", label: "Кейсы" },
  { href: "#addons", label: "Доп. защита" },
  { href: "#lead-form", label: "Заявка" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="section-shell flex min-h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold text-navy sm:text-base"
          aria-label="Кварта Страхование, перейти к началу страницы"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>Кварта Страхование</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-graphite md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md transition-colors hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#lead-form"
          className="focus-ring inline-flex items-center justify-center rounded-md bg-navy px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#0E263A]"
        >
          Оставить заявку
        </a>
      </div>
    </header>
  );
}

import { Link, useLocation } from "@tanstack/react-router";
import { Sprout } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Today" },
  { to: "/garden", label: "Garden" },
  { to: "/calendar", label: "Calendar" },
  { to: "/stats", label: "Stats" },
] as const;

export function NavBar() {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-50 px-4 py-3">
      <nav className="glass mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-5 py-3 shadow-soft">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-bloom shadow-bloom">
            <Sprout className="h-5 w-5 text-primary-foreground" />
          </span>
          Bloom
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "text-foreground/70 hover:bg-card hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          to="/dashboard"
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background shadow-soft transition-transform hover:scale-105 md:hidden"
        >
          Today
        </Link>
      </nav>
    </header>
  );
}

import { useEffect, useState } from "react";
import { NAV_LINKS, SECTION_IDS, SITE } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/utils/cn";
import { Close, Menu } from "./Icons";

export function Header() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (id: string) =>
    cn(
      "relative py-2 text-sm transition-colors duration-150",
      active === id ? "text-fg" : "text-fg-dim hover:text-fg",
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled || open
          ? "border-line bg-ink-900/92 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="text-[1.05rem] font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {SITE.name}
          <span className="text-ice">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={linkClass(link.id)}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-ice transition-transform duration-200 ease-out",
                  active === link.id ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${SITE.email}`}
          className="hidden rounded-full border border-line-strong px-4 py-1.5 text-sm text-fg transition-colors duration-150 hover:border-ice hover:text-ice md:inline-block"
        >
          Say hello
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-ink-900 md:hidden"
      >
        <ul className="shell py-3">
          {NAV_LINKS.map((link, i) => (
            <li key={link.id} className="border-b border-line last:border-0">
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 text-2xl font-medium tracking-tight"
              >
                {link.label}
                <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

import { SITE } from "@/data/site";
import { ArrowUp } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-950">
      <div className="shell flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <a href="#top" className="text-xl font-semibold tracking-tight">
            {SITE.name}
            <span className="text-ice">.</span>
          </a>
          <p className="mt-2 text-sm text-fg-muted">{SITE.tagline}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-ice"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5" />
          </a>
          <small className="text-xs text-fg-dim">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}

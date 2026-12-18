import { useEffect, useRef, useState } from "react";
import { PROFILE_LINKS, SITE } from "@/data/site";
import { Check, Copy, ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type CopyState = "idle" | "copied" | "failed";

const COPY_MESSAGE: Record<CopyState, string> = {
  idle: "",
  copied: "Email address copied.",
  failed: "Couldn’t copy automatically. Select the address and copy it manually.",
};

function useCopy(text: string) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  return { state, copy };
}

export function Contact() {
  const { state, copy } = useCopy(SITE.email);

  return (
    <section id="contact" aria-labelledby="contact-title" className="chunk-scope relative isolate overflow-hidden border-t border-line bg-navy py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="chunk-grid pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,transparent,#000_40%,#000_60%,transparent)]"
      />
      <div className="shell">
        <SectionHeader index="05" label="Contact" />

        <Reveal>
          <p className="mb-6 max-w-[44ch] text-fg-muted sm:text-lg">
            Have a project, a server that needs attention, or an idea worth building?
          </p>
          <h2
            id="contact-title"
            className="text-[clamp(2.75rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          >
            Let&rsquo;s make <span className="accent text-[1.06em]">something solid.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="kicker mb-4 text-fg-muted">Email</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={`mailto:${SITE.email}`}
                className="group relative break-all text-[clamp(1.35rem,3.6vw,2.5rem)] font-medium tracking-tight"
              >
                {SITE.email}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-100 bg-ice transition-transform duration-300 ease-out group-hover:scale-x-0"
                />
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm text-fg-muted transition-[color,border-color,transform] duration-150 ease-out hover:border-ice hover:text-fg active:scale-[0.97]"
              >
                {state === "copied" ? <Check className="size-3.5 text-ice" /> : <Copy className="size-3.5" />}
                {state === "copied" ? "Copied" : "Copy"}
              </button>
            </div>
            <p role="status" className="mt-3 min-h-5 text-sm text-fg-muted">
              {COPY_MESSAGE[state]}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={100}>
            <p className="kicker mb-4 text-fg-muted">Elsewhere</p>
            <ul className="border-t border-line-strong">
              {PROFILE_LINKS.map((link) => (
                <li key={link.label} className="border-b border-line-strong">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5 transition-colors duration-150 hover:text-ice"
                  >
                    <span>
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span className="flex items-center gap-2 font-mono text-xs text-fg-muted group-hover:text-ice">
                      {link.handle}
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

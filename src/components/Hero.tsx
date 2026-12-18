import { useRef, type CSSProperties, type PointerEvent } from "react";
import { SITE } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { useLocalTime } from "@/hooks/useLocalTime";
import { signed } from "@/lib/chunk";
import { ArrowRight } from "./Icons";

/**
 * Hero. The faint grid mirrors Minecraft's chunk layout; on devices with a mouse,
 * the cell under the cursor lights up and reports its offset from the page centre.
 * It is purely decorative and is hidden from assistive tech.
 */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function useChunkCursor() {
  const sectionRef = useRef<HTMLElement>(null);
  const cellRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const section = sectionRef.current;
    const cell = cellRef.current;
    const label = labelRef.current;
    if (event.pointerType !== "mouse" || !section || !cell || !label) return;

    const size = parseFloat(getComputedStyle(cell).width);
    if (!size) return;
    const rect = section.getBoundingClientRect();
    const col = Math.floor((event.clientX - rect.left) / size);
    const row = Math.floor((event.clientY - rect.top) / size);
    const centreCol = Math.floor(rect.width / size / 2);

    cell.style.transform = `translate3d(${col * size}px, ${row * size}px, 0)`;
    cell.style.opacity = "1";
    label.textContent = `${signed(col - centreCol)}, ${signed(row)}`;
  };

  const onPointerLeave = () => {
    if (cellRef.current) cellRef.current.style.opacity = "0";
  };

  return { sectionRef, cellRef, labelRef, onPointerMove, onPointerLeave };
}

export function Hero() {
  const { sectionRef, cellRef, labelRef, onPointerMove, onPointerLeave } = useChunkCursor();
  const time = useLocalTime(SITE.timeZone);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="chunk-scope relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="chunk-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_90%_75%_at_50%_30%,#000_25%,transparent_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          ref={cellRef}
          className="absolute left-0 top-0 size-(--cell) border border-ice/50 bg-ice/8 opacity-0 transition-opacity duration-200 max-md:hidden"
        >
          <span
            ref={labelRef}
            className="absolute left-full top-0 ml-2 whitespace-nowrap font-mono text-[0.6875rem] leading-none text-ice/80"
          />
        </div>
      </div>

      <div className="shell flex min-h-[100svh] flex-col justify-end pb-10 pt-32 sm:pb-14">
        <p className="rise kicker mb-8 flex items-center gap-3 sm:mb-10" style={delay(0)}>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ice" />
          Independent server developer · {SITE.location}
        </p>

        <h1
          id="hero-title"
          className="text-[clamp(2.75rem,12.5vw,5.5rem)] md:text-[clamp(3rem,10.5vw,9.25rem)] font-semibold leading-[0.93] tracking-[-0.045em]"
        >
          <span className="rise block" style={delay(80)}>
            I build the
          </span>
          <span className="rise block" style={delay(160)}>
            <span className="accent pr-[0.04em] text-[1.06em] tracking-[-0.02em]">worlds behind</span>
          </span>
          <span className="rise block" style={delay(240)}>
            the world.
          </span>
        </h1>

        <div
          className="rise mt-10 flex flex-col gap-8 sm:mt-14 md:flex-row md:items-end md:justify-between"
          style={delay(360)}
        >
          <p className="max-w-[34ch] text-lg leading-relaxed text-fg-muted sm:text-xl">
            Minecraft server development, configuration, and operations — shaped around the people who play.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ice px-6 text-[0.9375rem] font-medium text-ink-950 transition-[transform,background-color] duration-150 ease-out hover:bg-white active:scale-[0.97]"
            >
              View experience
              <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-[0.9375rem] font-medium transition-[transform,border-color,color] duration-150 ease-out hover:border-ice hover:text-ice active:scale-[0.97]"
            >
              Get in touch
            </a>
          </div>
        </div>

        <dl
          className="rise mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:mt-16 md:grid-cols-4"
          style={delay(460)}
        >
          <div>
            <dt className="kicker mb-2">Based in</dt>
            <dd className="text-sm">
              Manila, Philippines
              <span className="ml-2 font-mono text-fg-dim tabular-nums">
                <span className="sr-only">local time </span>
                {time}
              </span>
            </dd>
          </div>
          <div>
            <dt className="kicker mb-2">Practice</dt>
            <dd className="text-sm">Servers, plugins &amp; systems</dd>
          </div>
          <div>
            <dt className="kicker mb-2">Projects</dt>
            <dd className="text-sm">{PROJECTS.length} listed below</dd>
          </div>
          <div>
            <dt className="kicker mb-2">Also</dt>
            <dd className="text-sm">Moderation &amp; web development</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

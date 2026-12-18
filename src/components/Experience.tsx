import { useMemo, useState } from "react";
import { KIND_FILTERS, KIND_LABEL, PROJECTS, type Project, type ProjectKind, type StatusTone } from "@/data/projects";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type Filter = "all" | ProjectKind;

const DOT: Record<StatusTone, string> = {
  active: "bg-ice shadow-[0_0_0_4px_rgb(169_213_255/0.15)]",
  former: "bg-ice-dim",
  closed: "border border-fg-dim bg-transparent",
};

function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap font-mono text-xs text-fg-muted">
      <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", DOT[status.tone])} />
      {status.label}
    </span>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group relative grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-line py-6 transition-colors duration-200 hover:bg-navy/35 sm:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1.3fr)_9.5rem] sm:items-baseline sm:gap-x-6 sm:px-3 sm:py-7">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-ice transition-transform duration-200 ease-out group-hover:scale-y-100"
      />
      <span className="kicker pt-1.5 sm:pt-0">{project.id}</span>
      <div>
        <h3 className="text-xl font-medium tracking-tight transition-colors duration-150 group-hover:text-ice sm:text-2xl">
          {project.name}
        </h3>
        <p className="kicker mt-2 normal-case tracking-normal">{KIND_LABEL[project.kind]}</p>
      </div>
      <p className="col-start-2 mt-3 text-[0.9375rem] text-fg-muted sm:col-start-auto sm:mt-0">
        <span className="sr-only">Role: </span>
        {project.role}
      </p>
      <div className="col-start-2 mt-3 sm:col-start-auto sm:mt-0 sm:text-right">
        <StatusBadge status={project.status} />
      </div>
    </li>
  );
}

export function Experience() {
  const [filter, setFilter] = useState<Filter>("all");

  const filters = useMemo(
    () => [
      { value: "all" as const, label: "All", count: PROJECTS.length },
      ...KIND_FILTERS.map((f) => ({ ...f, count: PROJECTS.filter((p) => p.kind === f.value).length })),
    ],
    [],
  );
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 sm:py-32">
      <div className="shell">
        <SectionHeader index="01" label="Selected experience" />

        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2
              id="work-title"
              className="text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
            >
              Places I&rsquo;ve <span className="accent text-[1.06em]">helped build.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={100}>
            <p className="text-fg-muted">
              A record of teams, networks, and projects I&rsquo;ve contributed to. Past chapters remain part of the story.
            </p>
          </Reveal>
        </div>

        <div
          role="group"
          aria-label="Filter projects by type"
          className="mb-2 flex flex-wrap gap-x-1 gap-y-2"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]",
                filter === f.value
                  ? "border-ice bg-ice text-ink-950"
                  : "border-line-strong text-fg-muted hover:border-ice hover:text-fg",
              )}
            >
              {f.label}
              <span className={cn("font-mono text-xs", filter === f.value ? "text-ink-950/70" : "text-fg-dim")}>
                {f.count}
              </span>
            </button>
          ))}
        </div>

        <p role="status" className="sr-only">
          Showing {visible.length} of {PROJECTS.length} projects
        </p>

        <div
          aria-hidden="true"
          className="kicker mt-8 hidden grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1.3fr)_9.5rem] gap-x-6 border-b border-line-strong px-3 pb-3 sm:grid"
        >
          <span>No.</span>
          <span>Project</span>
          <span>Role</span>
          <span className="text-right">Status</span>
        </div>

        <ul className="border-t border-line-strong sm:border-t-0">
          {visible.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>

        <p className="mt-8 max-w-prose text-sm text-fg-dim">
          Project statuses reflect the information on my previous portfolio and may change as teams evolve.
        </p>
      </div>
    </section>
  );
}

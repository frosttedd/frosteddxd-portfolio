import { MAX_SKILL_MONTHS, SKILLS, type Skill } from "@/data/skills";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function SkillRow({ skill, index }: { skill: Skill; index: number }) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const width = `${Math.round((skill.months / MAX_SKILL_MONTHS) * 100)}%`;

  return (
    <li
      ref={ref}
      data-reveal=""
      className={cn("py-6", inView && "is-visible")}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="flex items-baseline gap-4 text-lg font-medium tracking-tight sm:text-xl">
          <span className="kicker w-5">{String(index + 1).padStart(2, "0")}</span>
          {skill.name}
        </h3>
        <p className="ml-9 font-mono text-xs text-fg-muted sm:ml-0 sm:whitespace-nowrap sm:text-right">{skill.duration}</p>
      </div>
      <div aria-hidden="true" className="mt-5 h-0.5 w-full bg-navy">
        <div className="bar h-0.5 bg-ice" style={{ width }} />
      </div>
    </li>
  );
}

export function Practice() {
  return (
    <section id="practice" aria-labelledby="practice-title" className="border-t border-line bg-ink-950 py-24 sm:py-32">
      <div className="shell">
        <SectionHeader index="02" label="How I work" />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal>
              <h2
                id="practice-title"
                className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em]"
              >
                The work is <span className="accent text-[1.06em]">in the details.</span>
              </h2>
              <p className="mt-8 max-w-[44ch] text-fg-muted">
                I care about the parts players may never see: the configuration choices, the systems that hold up under
                pressure, and the coordination that keeps a project moving.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-line">
              {SKILLS.map((skill, i) => (
                <SkillRow key={skill.name} skill={skill} index={i} />
              ))}
            </ul>
            <p className="mt-5 text-xs text-fg-dim">Bars are drawn to a shared scale of time spent.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

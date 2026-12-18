import { CAPABILITIES } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Intro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="border-t border-line py-24 sm:py-32">
      <div className="shell">
        <SectionHeader index="00" label="The short version" />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <h2
              id="intro-title"
              className="text-[clamp(1.75rem,4.2vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.03em]"
            >
              A good server is more than a collection of plugins. It is a{" "}
              <span className="accent text-[1.08em]">connected experience</span>
              <span className="text-fg-muted"> — reliable behind the scenes, memorable in the hands of its players.</span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={120}>
            <h3 className="kicker mb-5">What I do</h3>
            <ul className="border-t border-line">
              {CAPABILITIES.map((item) => (
                <li key={item} className="border-b border-line py-3 text-[0.9375rem] text-fg-muted">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

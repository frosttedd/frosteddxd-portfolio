import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const PARAGRAPHS = [
  "For me, creating a Minecraft server is about making a place people want to return to. Stability, thoughtful configuration, and good management matter because they shape what players actually experience.",
  "I like taking a project’s vision seriously: understanding what the team wants to create, paying attention to the small details, and finding practical ways to make the result feel its own.",
  "Outside server work, I enjoy drawing and crafts, exploring technology, coding, and playing badminton. Those interests keep me curious and give me different ways to think through problems.",
];

export function Philosophy() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-24 sm:py-32">
      <div className="shell">
        <SectionHeader index="03" label="My point of view" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <h2
              id="about-title"
              className="text-[clamp(2.75rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
            >
              Build for the <span className="accent text-[1.06em]">people inside it.</span>
            </h2>
          </Reveal>

          <div className="space-y-6 lg:col-span-4 lg:col-start-9 lg:pt-5">
            {PARAGRAPHS.map((text, i) => (
              <Reveal key={text} as="p" delay={i * 80} className="text-[0.9375rem] leading-relaxed text-fg-muted first:text-base first:text-fg">
                {text}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

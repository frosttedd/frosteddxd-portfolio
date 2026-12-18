import { CHUNK_CALCULATOR_URL } from "@/data/site";
import { ChunkPreview } from "./ChunkPreview";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function FeaturedTool() {
  return (
    <section id="tool" aria-labelledby="tool-title" className="border-t border-line bg-ink-950 py-24 sm:py-32">
      <div className="shell">
        <SectionHeader index="04" label="A tool I made" />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="kicker mb-6">Project 001</p>
            <h2
              id="tool-title"
              className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em]"
            >
              Chunk Calculator <span className="accent text-[1.06em]">for Bedrock.</span>
            </h2>
            <p className="mt-8 max-w-[42ch] text-fg-muted">
              A simple browser tool for working out Minecraft: Bedrock Edition chunk borders from world coordinates.
            </p>
            <a
              href={CHUNK_CALCULATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-ice px-6 text-[0.9375rem] font-medium text-ink-950 transition-[transform,background-color] duration-150 ease-out hover:bg-white active:scale-[0.97]"
            >
              Open the calculator
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px" />
            </a>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={120}>
            <ChunkPreview />
            <p className="mt-4 text-xs text-fg-dim">
              A quick preview of the idea: a chunk is 16 × 16 blocks. The full tool lives on its own page.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

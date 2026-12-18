// Deterministic post-build checks. Fails (exit 1) if the shipped page loses required content or metadata.
import { readFileSync, existsSync } from "node:fs";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const publicFiles = ["og.png", "robots.txt", "sitemap.xml", ".nojekyll"];

const PROJECTS = [
  "CopperHosting", "Windplex Network", "OroMC", "CyclesMC", "Serizon Network", "RyzenMC",
  "NovadaMC", "BarrioMC", "TrinityMC Network", "Pinoy Nodes", "Uncharted SMP",
];
const COPY = [
  "I build the", "worlds behind", "Build for the", "people inside it.",
  "Chunk Calculator", "frosteddxd@gmail.com", "Independent by nature. Intentional by design.",
];
const META = [
  /<title>[^<]*FrosteddXD/, /name="description"/, /property="og:image"/, /name="twitter:card"/,
  /rel="canonical"/, /application\/ld\+json/,
];

const failures = [];
for (const name of PROJECTS.concat(COPY)) if (!html.includes(name)) failures.push(`missing text: ${name}`);
for (const pattern of META) if (!pattern.test(html)) failures.push(`missing metadata: ${pattern}`);
for (const file of publicFiles) {
  if (!existsSync(new URL(`../dist/${file}`, import.meta.url))) failures.push(`missing dist/${file}`);
}
if (/<link[^>]+href="https?:\/\/(fonts|cdnjs)/.test(html)) failures.push("render-blocking third-party stylesheet found");
if (/src="\/(?!\/)/.test(html) || /<script[^>]+src=/.test(html)) failures.push("external script reference found (expected single-file build)");

if (failures.length > 0) {
  console.error(`verify-dist: ${failures.length} problem(s)\n - ${failures.join("\n - ")}`);
  process.exit(1);
}
console.log(`verify-dist: ok (${PROJECTS.length} projects, ${COPY.length} copy checks, ${META.length} metadata checks)`);

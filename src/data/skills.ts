export interface Skill {
  name: string;
  /** Duration exactly as stated on the previous portfolio. */
  duration: string;
  /** Approximate months, used only to draw a relative-length bar. */
  months: number;
}

export const SKILLS: readonly Skill[] = [
  { name: "Server setups", duration: "Almost 2 years", months: 24 },
  { name: "Server & plugin configuration", duration: "Almost 2 years", months: 24 },
  { name: "Web development", duration: "Practicing · 10 months", months: 10 },
  { name: "Server management", duration: "Almost 1 year", months: 12 },
  { name: "Moderation", duration: "1 year", months: 12 },
  { name: "Server administration", duration: "Almost 6 months", months: 6 },
];

export const MAX_SKILL_MONTHS = Math.max(...SKILLS.map((skill) => skill.months));

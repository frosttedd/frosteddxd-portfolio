export interface Skill {
  name: string;
  /** Duration exactly as stated on the previous portfolio. */
  duration: string;
  /** Approximate months, used only to draw a relative-length bar. */
  months: number;
}

export const SKILLS: readonly Skill[] = [
  { name: "Server setups", duration: "Almost 5 years", months: 60 },
  { name: "Server & plugin configuration", duration: "Almost 5 years", months: 60 },
  { name: "Web development", duration: "Practicing · 12 months", months: 12 },
  { name: "Server management", duration: "Almost 2 years", months: 24 },
  { name: "Moderation", duration: "2 years", months: 24 },
  { name: "Server administration", duration: "Almost 2 years", months: 24 },
];

export const MAX_SKILL_MONTHS = Math.max(...SKILLS.map((skill) => skill.months));

export const SITE = {
  name: "FrosteddXD",
  email: "frosteddxd@gmail.com",
  location: "Manila, PH",
  timeZone: "Asia/Manila",
  tagline: "Independent by nature. Intentional by design.",
} as const;

export const NAV_LINKS = [
  { id: "work", label: "Experience" },
  { id: "practice", label: "Practice" },
  { id: "about", label: "Approach" },
  { id: "tool", label: "Tool" },
  { id: "contact", label: "Contact" },
] as const;

export const SECTION_IDS = ["top", "intro", ...NAV_LINKS.map((link) => link.id)] as const;

export const CAPABILITIES = [
  "Minecraft server development and configuration",
  "Plugin configuration",
  "Server administration and management",
  "Systems administration",
  "Project coordination",
  "Community moderation",
  "Web development",
] as const;

export interface ProfileLink {
  label: string;
  handle: string;
  href: string;
}

export const PROFILE_LINKS: readonly ProfileLink[] = [
  {
    label: "Discord",
    handle: "frosteddxd",
    href: "https://discordapp.com/users/847380216551833630",
  },
  { label: "X / Twitter", handle: "@frosteddxd", href: "https://x.com/frosteddxd" },
  {
    label: "NameMC",
    handle: "FrosteddXD.1",
    href: "https://namemc.com/profile/FrosteddXD.1",
  },
  {
    label: "BuiltByBit",
    handle: "darkhunter4276",
    href: "https://builtbybit.com/members/darkhunter4276.377586/",
  },
  {
    label: "SpigotMC",
    handle: "darkhunter4276",
    href: "https://www.spigotmc.org/members/darkhunter4276.1573881/",
  },
];

export const CHUNK_CALCULATOR_URL = "https://frosttedd.github.io/frosteddxd-chunk-calculator-mcb/";

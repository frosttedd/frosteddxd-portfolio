export type ProjectKind = "server" | "network" | "hosting";
export type StatusTone = "active" | "former" | "closed";

export interface Project {
  id: string;
  name: string;
  kind: ProjectKind;
  role: string;
  status: { label: string; tone: StatusTone };
}

export const KIND_LABEL: Record<ProjectKind, string> = {
  server: "Minecraft server",
  network: "Minecraft network",
  hosting: "Hosting project",
};

export const KIND_FILTERS: readonly { value: ProjectKind; label: string }[] = [
  { value: "server", label: "Servers" },
  { value: "network", label: "Networks" },
  { value: "hosting", label: "Hosting" },
];

const CLOSED = { label: "Inactive · closed", tone: "closed" } as const;

/** Roles and statuses are carried over verbatim from the previous portfolio. */
export const PROJECTS: readonly Project[] = [
  { id: "01", name: "CopperHosting", kind: "hosting", role: "Project Manager", status: CLOSED },
  {
    id: "02",
    name: "Windplex Network",
    kind: "network",
    role: "Managing Assistant Owner",
    status: { label: "Active · resigned", tone: "former" },
  },
  { id: "03", name: "OroMC", kind: "server", role: "Developer", status: CLOSED },
  { id: "04", name: "CyclesMC", kind: "server", role: "Owner", status: CLOSED },
  {
    id: "05",
    name: "Serizon Network",
    kind: "network",
    role: "Developer",
    status: { label: "Active · resigned", tone: "former" },
  },
  { id: "06", name: "RyzenMC", kind: "server", role: "Developer", status: CLOSED },
  { id: "07", name: "NovadaMC", kind: "server", role: "Developer / Administrator", status: CLOSED },
  { id: "08", name: "BarrioMC", kind: "server", role: "Owner", status: CLOSED },
  {
    id: "09",
    name: "TrinityMC Network",
    kind: "network",
    role: "Network Manager / Developer / System Administrator",
    status: CLOSED,
  },
  { id: "10", name: "Pinoy Nodes", kind: "hosting", role: "Support Team Member", status: CLOSED },
  {
    id: "11",
    name: "Uncharted SMP",
    kind: "server",
    role: "Moderator",
    status: { label: "Active · resigned", tone: "former" },
  },
];

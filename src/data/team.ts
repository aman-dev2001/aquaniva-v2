import type { TeamMember } from "@/types";

/** PLACEHOLDER team profiles — replace names, roles, introductions and photographs. */
const L = (en: string) => ({ en });
const photo = (n: number) => ({ src: `/images/team/member-${n}.webp`, alt: L("Team member portrait placeholder") });

export const team: TeamMember[] = [
  { id: "m1", name: L("Team Member Name"), role: L("Director"), intro: L("Sets the organisation's direction and partnerships."), image: photo(1) },
  { id: "m2", name: L("Team Member Name"), role: L("Fisheries Specialist"), intro: L("Leads species, hatchery and pond management advice."), image: photo(2) },
  { id: "m3", name: L("Team Member Name"), role: L("Field Technical Officer"), intro: L("Visits farms and supports farmers on the ground."), image: photo(3) },
  { id: "m4", name: L("Team Member Name"), role: L("Training Coordinator"), intro: L("Plans and delivers farmer training programmes."), image: photo(4) },
];

export type PositionCategory = "Striker" | "Midfielder" | "Defender" | "Goalkeeper";

export interface PositionMeta {
  key: PositionCategory;
  label: string;
  singular: string;
  badgeCode: string;
  accentColor: string;
  badgeClasses: string;
}

// User specified order: Striker, Midfielder, Defender, Goalkeeper
export const POSITION_CATEGORIES: PositionMeta[] = [
  {
    key: "Striker",
    label: "STRIKERS",
    singular: "Striker",
    badgeCode: "FWD",
    accentColor: "#dc2626", // red
    badgeClasses: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    key: "Midfielder",
    label: "MIDFIELDERS",
    singular: "Midfielder",
    badgeCode: "MID",
    accentColor: "#4f46e5", // indigo
    badgeClasses: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    key: "Defender",
    label: "DEFENDERS",
    singular: "Defender",
    badgeCode: "DEF",
    accentColor: "#1B4193", // club royal blue
    badgeClasses: "bg-blue-50 text-[#1B4193] border-blue-200",
  },
  {
    key: "Goalkeeper",
    label: "GOALKEEPERS",
    singular: "Goalkeeper",
    badgeCode: "GK",
    accentColor: "#059669", // emerald
    badgeClasses: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

export function getPositionCategory(pos?: string): PositionCategory {
  if (!pos) return "Midfielder";
  const p = pos.toLowerCase().trim();

  // 1. Goalkeeper
  if (
    p.includes("goal") ||
    p.includes("keeper") ||
    p === "gk" ||
    p.includes("shot-stopper")
  ) {
    return "Goalkeeper";
  }

  // 2. Midfielder (must check before "defen" so "Defensive Midfield" is correctly Midfielder)
  if (
    p.includes("mid") ||
    p.includes("cdm") ||
    p.includes("cam") ||
    p.includes("cm") ||
    p.includes("playmaker") ||
    p.includes("half")
  ) {
    return "Midfielder";
  }

  // 3. Striker / Forward / Winger
  if (
    p.includes("striker") ||
    p.includes("forward") ||
    p.includes("winger") ||
    p.includes("attack") ||
    p.includes("cf") ||
    p.includes("lw") ||
    p.includes("rw") ||
    p.includes("st")
  ) {
    return "Striker";
  }

  // 4. Defender
  if (
    p.includes("defen") ||
    p.includes("back") ||
    p.includes("cb") ||
    p.includes("lb") ||
    p.includes("rb") ||
    p.includes("full back") ||
    p.includes("sweeper")
  ) {
    return "Defender";
  }

  return "Midfielder";
}

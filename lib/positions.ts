export type PositionCategory = "Goalkeeper" | "Defender" | "Midfielder" | "Striker";

export interface PositionMeta {
  key: PositionCategory;
  label: string;
  singular: string;
  badgeCode: string;
  accentColor: string;
  badgeClasses: string;
  description: string;
}

export const POSITION_CATEGORIES: PositionMeta[] = [
  {
    key: "Goalkeeper",
    label: "Goalkeepers",
    singular: "Goalkeeper",
    badgeCode: "GK",
    accentColor: "#059669", // emerald
    badgeClasses: "bg-emerald-50 text-emerald-700 border-emerald-200",
    description: "Agile shot-stoppers commanding the six-yard box, organizing defensive lines, and initiating quick distribution.",
  },
  {
    key: "Defender",
    label: "Defenders",
    singular: "Defender",
    badgeCode: "DEF",
    accentColor: "#1B4193", // club royal blue
    badgeClasses: "bg-blue-50 text-[#1B4193] border-blue-200",
    description: "Resolute center-backs and overlapping full-backs mastering 1v1 duels, aerial clearances, and defensive transitions.",
  },
  {
    key: "Midfielder",
    label: "Midfielders",
    singular: "Midfielder",
    badgeCode: "MID",
    accentColor: "#4f46e5", // indigo
    badgeClasses: "bg-indigo-50 text-indigo-700 border-indigo-200",
    description: "Central pivots, box-to-box dynamos, and creative playmakers orchestrating team tempo and progressive passing lines.",
  },
  {
    key: "Striker",
    label: "Strikers & Forwards",
    singular: "Striker",
    badgeCode: "FWD",
    accentColor: "#dc2626", // red
    badgeClasses: "bg-rose-50 text-rose-700 border-rose-200",
    description: "Clinical center-forwards and explosive wingers creating goalscoring threats, penetrating defenses, and pressing high.",
  },
];

export function getPositionCategory(pos?: string): PositionCategory {
  if (!pos) return "Midfielder";
  const p = pos.toLowerCase().trim();

  // Goalkeeper
  if (
    p.includes("goal") ||
    p.includes("keeper") ||
    p === "gk" ||
    p.includes("shot-stopper")
  ) {
    return "Goalkeeper";
  }

  // Defender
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

  // Striker / Forward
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

  // Midfielder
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

  return "Midfielder";
}

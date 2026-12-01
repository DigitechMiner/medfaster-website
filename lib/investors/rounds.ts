import type { InvestorsContent } from "@/content/pages/investors";

type Round = InvestorsContent["round"]["rounds"][number];

/** Rounds worth showing: named, with a status or at least one filled-in row (empty rows dropped) */
export function visibleRounds(rounds: Round[]) {
  return rounds
    .map((round) => ({ ...round, items: round.items.filter((item) => item.label.trim() && item.value.trim()) }))
    .filter((round) => round.name.trim() && (round.status.trim() || round.items.length > 0));
}

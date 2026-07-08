import { CLUBS, CLUB_MAP } from "@/lib/mock/clubs";
import { PLAYERS } from "@/lib/mock/players";
import { delay } from "@/lib/utils";
import type { Club, Player } from "@/types";

export interface ClubFilters {
  league?: string;
  search?: string;
}

export async function getClubs(
  filters: ClubFilters = {},
): Promise<Club[]> {
  await delay(150);
  const { league, search } = filters;
  return CLUBS.filter((c) =>
    league && league !== "All" ? c.league === league : true,
  )
    .filter((c) =>
      search
        ? c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.city.toLowerCase().includes(search.toLowerCase())
        : true,
    )
    .sort((a, b) => b.marketValue - a.marketValue);
}

export async function getClubById(id: string): Promise<Club | null> {
  await delay(100);
  return CLUB_MAP.get(id) ?? null;
}

export async function getClubSquad(clubId: string): Promise<Player[]> {
  await delay(100);
  return PLAYERS.filter((p) => p.clubId === clubId).sort(
    (a, b) => b.marketValue - a.marketValue,
  );
}

export function getLeagues(): string[] {
  return Array.from(new Set(CLUBS.map((c) => c.league))).sort();
}

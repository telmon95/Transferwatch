import { CLUB_MAP } from "@/lib/mock/clubs";
import { PLAYERS, PLAYER_MAP } from "@/lib/mock/players";
import { delay } from "@/lib/utils";
import type { Club, Player, Position } from "@/types";

export interface PlayerFilters {
  position?: Position | "All";
  clubId?: string;
  search?: string;
  sort?: "value" | "rating" | "age" | "name";
}

export async function getPlayers(
  filters: PlayerFilters = {},
): Promise<Player[]> {
  await delay(150);
  const { position = "All", clubId, search, sort = "value" } = filters;

  const result = PLAYERS.filter((p) =>
    position === "All" ? true : p.position === position,
  )
    .filter((p) => (clubId ? p.clubId === clubId : true))
    .filter((p) =>
      search
        ? p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.nationality.toLowerCase().includes(search.toLowerCase())
        : true,
    );

  return result.sort((a, b) => {
    switch (sort) {
      case "rating":
        return b.stats.rating - a.stats.rating;
      case "age":
        return a.age - b.age;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return b.marketValue - a.marketValue;
    }
  });
}

export async function getPlayerById(id: string): Promise<Player | null> {
  await delay(100);
  return PLAYER_MAP.get(id) ?? null;
}

/** Resolve several players by id (used by Compare + Watchlist). */
export async function getPlayersByIds(ids: string[]): Promise<Player[]> {
  await delay(100);
  return ids
    .map((id) => PLAYER_MAP.get(id))
    .filter((p): p is Player => p !== undefined);
}

export function getClubForPlayer(player: Player): Club | null {
  return CLUB_MAP.get(player.clubId) ?? null;
}

export const POSITIONS: Position[] = [
  "Goalkeeper",
  "Defender",
  "Midfielder",
  "Forward",
];

import { CLUB_MAP } from "@/lib/mock/clubs";
import { PLAYER_MAP } from "@/lib/mock/players";
import { TRANSFERS } from "@/lib/mock/transfers";
import { delay } from "@/lib/utils";
import type { EnrichedTransfer, Transfer, TransferStatus } from "@/types";

/**
 * Data-access layer for transfers. Reads from the mock dataset today; swapping
 * these functions for Supabase/PostgreSQL queries is the only change required
 * to go live (the SQL schema already matches these shapes).
 */

function enrich(transfer: Transfer): EnrichedTransfer | null {
  const player = PLAYER_MAP.get(transfer.playerId);
  const toClub = CLUB_MAP.get(transfer.toClubId);
  if (!player || !toClub) return null;
  return {
    ...transfer,
    player,
    fromClub: transfer.fromClubId
      ? (CLUB_MAP.get(transfer.fromClubId) ?? null)
      : null,
    toClub,
  };
}

export interface TransferFilters {
  status?: TransferStatus | "All";
  clubId?: string;
  search?: string;
}

export async function getTransfers(
  filters: TransferFilters = {},
): Promise<EnrichedTransfer[]> {
  await delay(150);
  const { status = "All", clubId, search } = filters;

  return TRANSFERS.map(enrich)
    .filter((t): t is EnrichedTransfer => t !== null)
    .filter((t) => (status === "All" ? true : t.status === status))
    .filter((t) =>
      clubId ? t.toClubId === clubId || t.fromClubId === clubId : true,
    )
    .filter((t) =>
      search
        ? t.player.name.toLowerCase().includes(search.toLowerCase()) ||
          t.toClub.name.toLowerCase().includes(search.toLowerCase())
        : true,
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getLatestTransfers(
  limit = 6,
): Promise<EnrichedTransfer[]> {
  const all = await getTransfers({ status: "Completed" });
  return all.slice(0, limit);
}

export async function getTransfersForClub(
  clubId: string,
): Promise<EnrichedTransfer[]> {
  return getTransfers({ clubId });
}

"use client";

import Link from "next/link";
import { Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { CardGridSkeleton } from "@/components/ui/skeletons";
import { PlayerCard } from "@/features/players/components/player-card";
import { useWatchlist } from "@/features/watchlist/store";
import { PLAYER_MAP } from "@/lib/mock/players";
import { formatFee } from "@/lib/utils";

export function WatchlistView() {
  const { ids, hydrated, clear } = useWatchlist();

  if (!hydrated) {
    return <CardGridSkeleton count={3} />;
  }

  const players = ids
    .map((id) => PLAYER_MAP.get(id))
    .filter((p) => p !== undefined);

  if (players.length === 0) {
    return (
      <EmptyState
        icon={Star}
        title="Your watchlist is empty"
        description="Tap the star on any player to start tracking them here."
        action={
          <Button asChild>
            <Link href="/players">Browse players</Link>
          </Button>
        }
      />
    );
  }

  const totalValue = players.reduce((sum, p) => sum + p.marketValue, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-muted/30 px-5 py-4">
        <div className="flex gap-8 text-sm">
          <div>
            <p className="text-muted-foreground">Players tracked</p>
            <p className="text-xl font-bold">{players.length}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Combined value</p>
            <p className="text-xl font-bold text-primary">
              {formatFee(totalValue)}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={clear}>
          <Trash2 className="h-4 w-4" />
          Clear all
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}

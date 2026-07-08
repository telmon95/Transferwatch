import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ClubCrest } from "@/features/clubs/components/club-crest";
import { WatchButton } from "@/features/watchlist/components/watch-button";
import { CLUB_MAP } from "@/lib/mock/clubs";
import { formatFee } from "@/lib/utils";
import type { Player, Position } from "@/types";

const positionVariant: Record<
  Position,
  "default" | "secondary" | "success" | "warning"
> = {
  Goalkeeper: "warning",
  Defender: "secondary",
  Midfielder: "default",
  Forward: "success",
};

export function PlayerCard({ player }: { player: Player }) {
  const club = CLUB_MAP.get(player.clubId);

  return (
    <Card className="group relative flex h-full flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div className="absolute right-4 top-4">
        <WatchButton playerId={player.id} size="icon" variant="ghost" />
      </div>

      <Link href={`/players/${player.id}`} className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-lg font-bold">
          {player.shirtNumber}
        </div>
        <div className="min-w-0">
          <h3 className="truncate pr-8 font-semibold leading-tight group-hover:text-primary">
            {player.name}
          </h3>
          <p className="text-sm text-muted-foreground">{player.nationality}</p>
        </div>
      </Link>

      <div className="mt-4 flex items-center gap-2">
        <Badge variant={positionVariant[player.position]}>
          {player.position}
        </Badge>
        <Badge variant="outline">{player.age} yrs</Badge>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <Stat label="Goals" value={player.stats.goals} />
        <Stat label="Assists" value={player.stats.assists} />
        <Stat
          label="Rating"
          value={player.stats.rating.toFixed(1)}
          highlight
        />
      </dl>

      <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {club ? (
            <>
              <ClubCrest club={club} className="h-6 w-6 rounded text-[9px]" />
              <span className="truncate">{club.shortName}</span>
            </>
          ) : (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" /> Free agent
            </span>
          )}
        </div>
        <span className="font-semibold text-primary">
          {formatFee(player.marketValue)}
        </span>
      </div>
    </Card>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-md bg-muted/60 py-2">
      <div
        className={
          highlight
            ? "text-base font-bold text-primary"
            : "text-base font-bold"
        }
      >
        {value}
      </div>
      <div className="text-[11px] text-muted-foreground">{label}</div>
    </div>
  );
}

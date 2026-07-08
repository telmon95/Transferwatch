import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ClubCrest } from "@/features/clubs/components/club-crest";
import { formatFee, timeAgo } from "@/lib/utils";
import type { EnrichedTransfer, TransferStatus } from "@/types";

const statusVariant: Record<
  TransferStatus,
  "success" | "warning" | "secondary"
> = {
  Completed: "success",
  Rumour: "warning",
  Negotiating: "secondary",
};

export function TransferCard({ transfer }: { transfer: EnrichedTransfer }) {
  return (
    <Card className="p-5 transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/players/${transfer.player.id}`}
          className="min-w-0 font-semibold hover:text-primary"
        >
          {transfer.player.name}
        </Link>
        <Badge variant={statusVariant[transfer.status]}>
          {transfer.status}
        </Badge>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {transfer.fromClub ? (
            <>
              <ClubCrest
                club={transfer.fromClub}
                className="h-7 w-7 rounded text-[9px]"
              />
              <span className="truncate text-sm text-muted-foreground">
                {transfer.fromClub.shortName}
              </span>
            </>
          ) : (
            <span className="truncate text-sm text-muted-foreground">
              Free agent
            </span>
          )}
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <span className="truncate text-right text-sm font-medium">
            {transfer.toClub.shortName}
          </span>
          <ClubCrest
            club={transfer.toClub}
            className="h-7 w-7 rounded text-[9px]"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-primary">
            {formatFee(transfer.fee)}
          </span>
          <Badge variant="outline">{transfer.type}</Badge>
        </div>
        <span className="text-xs text-muted-foreground">
          {timeAgo(transfer.date)}
        </span>
      </div>
    </Card>
  );
}

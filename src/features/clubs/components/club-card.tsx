import Link from "next/link";
import { MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatFee } from "@/lib/utils";
import { ClubCrest } from "./club-crest";
import type { Club } from "@/types";

export function ClubCard({ club }: { club: Club }) {
  return (
    <Link href={`/clubs/${club.id}`} className="group block">
      <Card className="h-full p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <ClubCrest club={club} className="h-12 w-12 text-sm" />
            <div>
              <h3 className="font-semibold leading-tight group-hover:text-primary">
                {club.name}
              </h3>
              <p className="text-sm text-muted-foreground">{club.league}</p>
            </div>
          </div>
          <Badge variant="secondary">{club.country}</Badge>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Squad value</dt>
            <dd className="font-semibold text-primary">
              {formatFee(club.marketValue)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Founded</dt>
            <dd className="font-medium">{club.founded}</dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {club.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {club.squadSize} players
          </span>
        </div>
      </Card>
    </Link>
  );
}

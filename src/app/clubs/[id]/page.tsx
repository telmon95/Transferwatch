import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/page-header";
import { ClubCrest } from "@/features/clubs/components/club-crest";
import { PlayerCard } from "@/features/players/components/player-card";
import { TransferCard } from "@/features/transfers/components/transfer-card";
import { getClubById, getClubSquad } from "@/features/clubs/api";
import { getTransfersForClub } from "@/features/transfers/api";
import { CLUBS } from "@/lib/mock/clubs";
import { formatFee } from "@/lib/utils";

export function generateStaticParams() {
  return CLUBS.map((club) => ({ id: club.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const club = await getClubById(id);
  return { title: club?.name ?? "Club not found" };
}

export default async function ClubDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const club = await getClubById(id);
  if (!club) notFound();

  const [squad, transfers] = await Promise.all([
    getClubSquad(club.id),
    getTransfersForClub(club.id),
  ]);

  return (
    <Container className="space-y-10">
      <div>
        <Link
          href="/clubs"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to clubs
        </Link>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <ClubCrest club={club} className="h-20 w-20 rounded-xl text-xl" />
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight">{club.name}</h1>
            <Badge variant="secondary">{club.league}</Badge>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {club.stadium}, {club.city}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-4 w-4" />
              Founded {club.founded}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-4 w-4" />
              {club.squadSize} players
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Squad value" value={formatFee(club.marketValue)} />
        <StatCard label="Country" value={club.country} />
        <StatCard label="Squad size" value={`${club.squadSize}`} />
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold">Squad ({squad.length})</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {squad.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      </section>

      {transfers.length > 0 ? (
        <section>
          <h2 className="mb-4 text-xl font-bold">Recent transfer activity</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {transfers.map((t) => (
              <TransferCard key={t.id} transfer={t} />
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-bold text-primary">{value}</p>
      </CardContent>
    </Card>
  );
}

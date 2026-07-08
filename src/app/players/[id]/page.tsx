import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, GitCompareArrows } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/page-header";
import { ClubCrest } from "@/features/clubs/components/club-crest";
import { WatchButton } from "@/features/watchlist/components/watch-button";
import { getClubForPlayer, getPlayerById } from "@/features/players/api";
import { PLAYERS } from "@/lib/mock/players";
import { formatDate, formatFee } from "@/lib/utils";

export function generateStaticParams() {
  return PLAYERS.map((player) => ({ id: player.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const player = await getPlayerById(id);
  return { title: player?.name ?? "Player not found" };
}

export default async function PlayerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const player = await getPlayerById(id);
  if (!player) notFound();
  const club = getClubForPlayer(player);

  const stats = [
    { label: "Appearances", value: player.stats.appearances },
    { label: "Goals", value: player.stats.goals },
    { label: "Assists", value: player.stats.assists },
    { label: "Minutes", value: player.stats.minutes.toLocaleString() },
    { label: "Avg. rating", value: player.stats.rating.toFixed(1) },
    {
      label: "Goal involvements",
      value: player.stats.goals + player.stats.assists,
    },
  ];

  const details = [
    { label: "Nationality", value: player.nationality },
    { label: "Age", value: `${player.age}` },
    { label: "Position", value: player.position },
    { label: "Preferred foot", value: player.preferredFoot },
    { label: "Height", value: `${player.height} cm` },
    { label: "Shirt number", value: `#${player.shirtNumber}` },
    { label: "Contract until", value: formatDate(player.contractUntil) },
    { label: "Market value", value: formatFee(player.marketValue) },
  ];

  return (
    <Container className="space-y-10">
      <Link
        href="/players"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to players
      </Link>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-muted text-3xl font-bold">
            {player.shirtNumber}
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              {player.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{player.position}</Badge>
              <Badge variant="outline">{player.nationality}</Badge>
              {club ? (
                <Link
                  href={`/clubs/${club.id}`}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <ClubCrest club={club} className="h-6 w-6 rounded text-[9px]" />
                  {club.name}
                </Link>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <WatchButton playerId={player.id} withLabel />
          <Button asChild variant="outline">
            <Link href={`/compare?players=${player.id}`}>
              <GitCompareArrows className="h-4 w-4" />
              Compare
            </Link>
          </Button>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold">Season statistics</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="mt-1 text-2xl font-bold text-primary">
                  {s.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Player details</h2>
        <Card>
          <dl className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0">
            {details.map((d) => (
              <div
                key={d.label}
                className="flex items-center justify-between px-6 py-4"
              >
                <dt className="text-sm text-muted-foreground">{d.label}</dt>
                <dd className="text-sm font-medium">{d.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>
    </Container>
  );
}

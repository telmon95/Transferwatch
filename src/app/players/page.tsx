import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/page-header";
import { PlayerBrowser } from "@/features/players/components/player-browser";
import { getPlayers } from "@/features/players/api";
import { getClubs } from "@/features/clubs/api";

export const metadata: Metadata = {
  title: "Players",
  description: "Browse and filter players by position, club, and value.",
};

export default async function PlayersPage() {
  const [players, clubs] = await Promise.all([getPlayers(), getClubs()]);

  return (
    <Container className="space-y-8">
      <PageHeader
        title="Players"
        description="Search the player database and filter by position, club, or market value."
      />
      <PlayerBrowser
        players={players}
        clubs={clubs.map((c) => ({ id: c.id, name: c.name }))}
      />
    </Container>
  );
}

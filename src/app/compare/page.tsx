import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/page-header";
import { CompareView } from "@/features/compare/components/compare-view";
import { getPlayers } from "@/features/players/api";
import { getClubs } from "@/features/clubs/api";

export const metadata: Metadata = {
  title: "Compare",
  description: "Compare players head-to-head across key metrics.",
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ players?: string }>;
}) {
  const [players, clubs, sp] = await Promise.all([
    getPlayers({ sort: "name" }),
    getClubs(),
    searchParams,
  ]);

  const initialIds = sp.players ? sp.players.split(",").filter(Boolean) : [];

  return (
    <Container className="space-y-8">
      <PageHeader
        title="Compare players"
        description="Line up players side by side and see who comes out on top across every metric."
      />
      <CompareView
        players={players}
        clubs={clubs}
        initialIds={initialIds}
      />
    </Container>
  );
}

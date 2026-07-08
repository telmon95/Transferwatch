import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/page-header";
import { ClubBrowser } from "@/features/clubs/components/club-browser";
import { getClubs, getLeagues } from "@/features/clubs/api";

export const metadata: Metadata = {
  title: "Clubs",
  description: "Browse clubs across Europe's top leagues.",
};

export default async function ClubsPage() {
  const clubs = await getClubs();
  const leagues = getLeagues();

  return (
    <Container className="space-y-8">
      <PageHeader
        title="Clubs"
        description="Explore clubs across Europe's biggest leagues, ranked by squad value."
      />
      <ClubBrowser clubs={clubs} leagues={leagues} />
    </Container>
  );
}

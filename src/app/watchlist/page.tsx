import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/page-header";
import { WatchlistView } from "@/features/watchlist/components/watchlist-view";

export const metadata: Metadata = {
  title: "Watchlist",
  description: "The players you're tracking, all in one place.",
};

export default function WatchlistPage() {
  return (
    <Container className="space-y-8">
      <PageHeader
        title="Watchlist"
        description="Every player you're keeping an eye on, saved to this device."
      />
      <WatchlistView />
    </Container>
  );
}

import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/page-header";
import { TransferBrowser } from "@/features/transfers/components/transfer-browser";
import { getTransfers } from "@/features/transfers/api";
import { getClubs } from "@/features/clubs/api";

export const metadata: Metadata = {
  title: "Latest Transfers",
  description: "Completed deals, negotiations, and rumours from the transfer window.",
};

export default async function TransfersPage() {
  const [transfers, clubs] = await Promise.all([
    getTransfers(),
    getClubs(),
  ]);

  return (
    <Container className="space-y-8">
      <PageHeader
        title="Latest Transfers"
        description="Completed deals, live negotiations, and the biggest rumours from the Summer 2026 window."
      />
      <TransferBrowser
        transfers={transfers}
        clubs={clubs.map((c) => ({ id: c.id, name: c.name }))}
      />
    </Container>
  );
}

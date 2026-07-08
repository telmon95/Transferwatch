import Link from "next/link";
import {
  ArrowRight,
  GitCompareArrows,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/page-header";
import { TransferCard } from "@/features/transfers/components/transfer-card";
import { PlayerCard } from "@/features/players/components/player-card";
import { getLatestTransfers } from "@/features/transfers/api";
import { getPlayers } from "@/features/players/api";
import { getClubs } from "@/features/clubs/api";
import { formatFee } from "@/lib/utils";

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Live transfer feed",
    description:
      "Follow completed deals, rumours, and ongoing negotiations across Europe's top leagues.",
  },
  {
    icon: GitCompareArrows,
    title: "Head-to-head compare",
    description:
      "Line up players side by side and compare stats, value, and contract details.",
  },
  {
    icon: Star,
    title: "Personal watchlist",
    description:
      "Save the players you're tracking and keep everything in one place.",
  },
];

export default async function HomePage() {
  const [transfers, players, clubs] = await Promise.all([
    getLatestTransfers(3),
    getPlayers({ sort: "rating" }),
    getClubs(),
  ]);
  const topPlayers = players.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background" />
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Summer 2026 transfer window is open
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
              Every transfer.{" "}
              <span className="text-primary">One hub.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Track football transfers, explore clubs and players, compare
              talent head-to-head, and build your own watchlist.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/transfers">
                  Latest transfers
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/compare">Compare players</Link>
              </Button>
            </div>
          </div>

          <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4">
            <Stat value={`${clubs.length}`} label="Clubs" />
            <Stat value={`${players.length}+`} label="Players" />
            <Stat
              value={formatFee(
                clubs.reduce((sum, c) => sum + c.marketValue, 0),
              )}
              label="Combined value"
            />
          </dl>
        </Container>
      </section>

      <Container className="space-y-16">
        <section className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title}>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {f.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>

        <Section
          title="Latest transfers"
          href="/transfers"
          linkLabel="View all transfers"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {transfers.map((t) => (
              <TransferCard key={t.id} transfer={t} />
            ))}
          </div>
        </Section>

        <Section
          title="Top rated players"
          href="/players"
          linkLabel="Browse all players"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {topPlayers.map((p) => (
              <PlayerCard key={p.id} player={p} />
            ))}
          </div>
        </Section>

        <section className="rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-transparent p-8 text-center sm:p-12">
          <ShieldCheck className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-4 text-2xl font-bold">Ready to dive deeper?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Create a free account to save players to your watchlist and
            personalise your TransferHub experience.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/auth/sign-up">Get started</Link>
          </Button>
        </section>
      </Container>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 text-center">
      <dt className="text-2xl font-bold text-primary sm:text-3xl">{value}</dt>
      <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
    </div>
  );
}

function Section({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string;
  href: string;
  linkLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      {children}
    </section>
  );
}

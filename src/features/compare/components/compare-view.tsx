"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GitCompareArrows, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { ClubCrest } from "@/features/clubs/components/club-crest";
import { cn, formatDate, formatFee } from "@/lib/utils";
import type { Club, Player } from "@/types";

const MAX = 3;

type RowKey =
  | "value"
  | "age"
  | "rating"
  | "goals"
  | "assists"
  | "appearances"
  | "minutes";

interface Row {
  key: RowKey;
  label: string;
  get: (p: Player) => number;
  render: (p: Player) => string;
  /** true = higher is better, false = lower is better. */
  higherBetter: boolean;
}

const ROWS: Row[] = [
  {
    key: "value",
    label: "Market value",
    get: (p) => p.marketValue,
    render: (p) => formatFee(p.marketValue),
    higherBetter: true,
  },
  {
    key: "age",
    label: "Age",
    get: (p) => p.age,
    render: (p) => `${p.age}`,
    higherBetter: false,
  },
  {
    key: "rating",
    label: "Avg. rating",
    get: (p) => p.stats.rating,
    render: (p) => p.stats.rating.toFixed(1),
    higherBetter: true,
  },
  {
    key: "goals",
    label: "Goals",
    get: (p) => p.stats.goals,
    render: (p) => `${p.stats.goals}`,
    higherBetter: true,
  },
  {
    key: "assists",
    label: "Assists",
    get: (p) => p.stats.assists,
    render: (p) => `${p.stats.assists}`,
    higherBetter: true,
  },
  {
    key: "appearances",
    label: "Appearances",
    get: (p) => p.stats.appearances,
    render: (p) => `${p.stats.appearances}`,
    higherBetter: true,
  },
  {
    key: "minutes",
    label: "Minutes",
    get: (p) => p.stats.minutes,
    render: (p) => p.stats.minutes.toLocaleString(),
    higherBetter: true,
  },
];

export function CompareView({
  players,
  clubs,
  initialIds = [],
}: {
  players: Player[];
  clubs: Club[];
  initialIds?: string[];
}) {
  const clubMap = useMemo(
    () => new Map(clubs.map((c) => [c.id, c])),
    [clubs],
  );
  const playerMap = useMemo(
    () => new Map(players.map((p) => [p.id, p])),
    [players],
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialIds.filter((id) => playerMap.has(id)).slice(0, MAX),
  );

  const selected = selectedIds
    .map((id) => playerMap.get(id))
    .filter((p): p is Player => p !== undefined);

  const add = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) || prev.length >= MAX ? prev : [...prev, id],
    );
  const remove = (id: string) =>
    setSelectedIds((prev) => prev.filter((x) => x !== id));

  const bestForRow = (row: Row): number | null => {
    if (selected.length < 2) return null;
    const values = selected.map(row.get);
    return row.higherBetter ? Math.max(...values) : Math.min(...values);
  };

  return (
    <div className="space-y-8">
      <PlayerPicker
        players={players}
        selectedIds={selectedIds}
        onAdd={add}
        disabled={selected.length >= MAX}
        clubMap={clubMap}
      />

      {selected.length === 0 ? (
        <EmptyState
          icon={GitCompareArrows}
          title="Pick players to compare"
          description={`Select up to ${MAX} players above to see their stats side by side.`}
        />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-left font-medium text-muted-foreground">
                  Metric
                </th>
                {selected.map((p) => {
                  const club = clubMap.get(p.clubId);
                  return (
                    <th key={p.id} className="p-4 text-left align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/players/${p.id}`}
                            className="font-semibold hover:text-primary"
                          >
                            {p.name}
                          </Link>
                          <div className="mt-1 flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                            {club ? (
                              <>
                                <ClubCrest
                                  club={club}
                                  className="h-4 w-4 rounded-sm text-[7px]"
                                />
                                {club.shortName}
                              </>
                            ) : (
                              "Free agent"
                            )}
                          </div>
                          <Badge variant="outline" className="mt-2">
                            {p.position}
                          </Badge>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => {
                const best = bestForRow(row);
                return (
                  <tr
                    key={row.key}
                    className="border-b border-border last:border-0"
                  >
                    <td className="p-4 font-medium text-muted-foreground">
                      {row.label}
                    </td>
                    {selected.map((p) => {
                      const isBest =
                        best !== null && row.get(p) === best;
                      return (
                        <td
                          key={p.id}
                          className={cn(
                            "p-4 font-semibold",
                            isBest && "text-primary",
                          )}
                        >
                          <span className="inline-flex items-center gap-2">
                            {row.render(p)}
                            {isBest ? (
                              <Badge variant="success">Best</Badge>
                            ) : null}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  Contract until
                </td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4 font-semibold">
                    {formatDate(p.contractUntil)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function PlayerPicker({
  players,
  selectedIds,
  onAdd,
  disabled,
  clubMap,
}: {
  players: Player[];
  selectedIds: string[];
  onAdd: (id: string) => void;
  disabled: boolean;
  clubMap: Map<string, Club>;
}) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    if (!query) return [];
    return players
      .filter((p) => !selectedIds.includes(p.id))
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 6);
  }, [players, query, selectedIds]);

  return (
    <div className="relative max-w-md">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={
          disabled ? "Maximum players selected" : "Add a player to compare…"
        }
        disabled={disabled}
        aria-label="Search players to compare"
      />
      {results.length > 0 ? (
        <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-lg border border-border bg-card shadow-lg">
          {results.map((p) => {
            const club = clubMap.get(p.clubId);
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => {
                    onAdd(p.id);
                    setQuery("");
                  }}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
                >
                  <span className="flex items-center gap-2">
                    {club ? (
                      <ClubCrest
                        club={club}
                        className="h-5 w-5 rounded-sm text-[8px]"
                      />
                    ) : null}
                    <span className="font-medium">{p.name}</span>
                    <span className="text-muted-foreground">
                      {p.position}
                    </span>
                  </span>
                  <Plus className="h-4 w-4 text-muted-foreground" />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

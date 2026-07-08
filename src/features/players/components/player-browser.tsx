"use client";

import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Input, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { PlayerCard } from "./player-card";
import type { Player, Position } from "@/types";

const POSITIONS: (Position | "All")[] = [
  "All",
  "Goalkeeper",
  "Defender",
  "Midfielder",
  "Forward",
];

type Sort = "value" | "rating" | "age" | "name";

export function PlayerBrowser({
  players,
  clubs,
}: {
  players: Player[];
  clubs: { id: string; name: string }[];
}) {
  const [position, setPosition] = useState<Position | "All">("All");
  const [clubId, setClubId] = useState("All");
  const [sort, setSort] = useState<Sort>("value");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return players
      .filter((p) => (position === "All" ? true : p.position === position))
      .filter((p) => (clubId === "All" ? true : p.clubId === clubId))
      .filter((p) =>
        search
          ? p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.nationality.toLowerCase().includes(search.toLowerCase())
          : true,
      )
      .sort((a, b) => {
        switch (sort) {
          case "rating":
            return b.stats.rating - a.stats.rating;
          case "age":
            return a.age - b.age;
          case "name":
            return a.name.localeCompare(b.name);
          default:
            return b.marketValue - a.marketValue;
        }
      });
  }, [players, position, clubId, search, sort]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {POSITIONS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPosition(p)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              position === p
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Select
          value={clubId}
          onChange={(e) => setClubId(e.target.value)}
          className="sm:w-48"
          aria-label="Filter by club"
        >
          <option value="All">All clubs</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="sm:w-48"
          aria-label="Sort players"
        >
          <option value="value">Sort: Market value</option>
          <option value="rating">Sort: Rating</option>
          <option value="age">Sort: Age (youngest)</option>
          <option value="name">Sort: Name (A–Z)</option>
        </Select>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search players or nationality"
            className="pl-9"
            aria-label="Search players"
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {players.length} players
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No players found"
          description="Try adjusting your filters or search term."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      )}
    </div>
  );
}

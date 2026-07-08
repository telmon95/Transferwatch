"use client";

import { useMemo, useState } from "react";
import { Search, Shield } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Input, Select } from "@/components/ui/input";
import { ClubCard } from "./club-card";
import type { Club } from "@/types";

export function ClubBrowser({
  clubs,
  leagues,
}: {
  clubs: Club[];
  leagues: string[];
}) {
  const [league, setLeague] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      clubs
        .filter((c) => (league === "All" ? true : c.league === league))
        .filter((c) =>
          search
            ? c.name.toLowerCase().includes(search.toLowerCase()) ||
              c.city.toLowerCase().includes(search.toLowerCase())
            : true,
        ),
    [clubs, league, search],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Select
          value={league}
          onChange={(e) => setLeague(e.target.value)}
          className="sm:w-56"
          aria-label="Filter by league"
        >
          <option value="All">All leagues</option>
          {leagues.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </Select>
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clubs"
            className="pl-9"
            aria-label="Search clubs"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Shield}
          title="No clubs found"
          description="Try a different league or search term."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      )}
    </div>
  );
}

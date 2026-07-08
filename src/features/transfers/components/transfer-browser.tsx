"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Search } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Input, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { TransferCard } from "./transfer-card";
import type { EnrichedTransfer, TransferStatus } from "@/types";

const STATUSES: (TransferStatus | "All")[] = [
  "All",
  "Completed",
  "Negotiating",
  "Rumour",
];

export function TransferBrowser({
  transfers,
  clubs,
}: {
  transfers: EnrichedTransfer[];
  clubs: { id: string; name: string }[];
}) {
  const [status, setStatus] = useState<TransferStatus | "All">("All");
  const [clubId, setClubId] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return transfers
      .filter((t) => (status === "All" ? true : t.status === status))
      .filter((t) =>
        clubId === "All"
          ? true
          : t.toClubId === clubId || t.fromClubId === clubId,
      )
      .filter((t) =>
        search
          ? t.player.name.toLowerCase().includes(search.toLowerCase()) ||
            t.toClub.name.toLowerCase().includes(search.toLowerCase())
          : true,
      );
  }, [transfers, status, clubId, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                status === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {s}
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
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search players or clubs"
              className="pl-9 sm:w-64"
              aria-label="Search transfers"
            />
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {transfers.length} transfers
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ArrowLeftRight}
          title="No transfers found"
          description="Try adjusting your filters or search term."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TransferCard key={t.id} transfer={t} />
          ))}
        </div>
      )}
    </div>
  );
}

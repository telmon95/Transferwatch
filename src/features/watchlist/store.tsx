"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "transferhub:watchlist";

interface WatchlistContextValue {
  ids: string[];
  isWatched: (playerId: string) => boolean;
  toggle: (playerId: string) => void;
  add: (playerId: string) => void;
  remove: (playerId: string) => void;
  clear: () => void;
  hydrated: boolean;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

/**
 * Client-side watchlist store persisted to localStorage. When Supabase auth is
 * enabled this is where you would mirror changes to the `watchlist_items`
 * table; the API surface is intentionally storage-agnostic.
 */
export function WatchlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      // Ignore malformed storage.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids, hydrated]);

  const add = useCallback(
    (playerId: string) =>
      setIds((prev) => (prev.includes(playerId) ? prev : [...prev, playerId])),
    [],
  );
  const remove = useCallback(
    (playerId: string) =>
      setIds((prev) => prev.filter((id) => id !== playerId)),
    [],
  );
  const toggle = useCallback(
    (playerId: string) =>
      setIds((prev) =>
        prev.includes(playerId)
          ? prev.filter((id) => id !== playerId)
          : [...prev, playerId],
      ),
    [],
  );
  const clear = useCallback(() => setIds([]), []);
  const isWatched = useCallback(
    (playerId: string) => ids.includes(playerId),
    [ids],
  );

  const value = useMemo(
    () => ({ ids, isWatched, toggle, add, remove, clear, hydrated }),
    [ids, isWatched, toggle, add, remove, clear, hydrated],
  );

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error("useWatchlist must be used within a WatchlistProvider");
  }
  return ctx;
}

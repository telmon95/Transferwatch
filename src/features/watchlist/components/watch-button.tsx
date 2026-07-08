"use client";

import { Star } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWatchlist } from "@/features/watchlist/store";

interface WatchButtonProps extends Omit<ButtonProps, "children"> {
  playerId: string;
  withLabel?: boolean;
}

/** Toggle a player in/out of the watchlist. */
export function WatchButton({
  playerId,
  withLabel = false,
  variant = "outline",
  size = withLabel ? "md" : "icon",
  className,
  ...props
}: WatchButtonProps) {
  const { isWatched, toggle, hydrated } = useWatchlist();
  const watched = hydrated && isWatched(playerId);

  return (
    <Button
      type="button"
      variant={watched ? "primary" : variant}
      size={size}
      aria-pressed={watched}
      aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(playerId);
      }}
      className={className}
      {...props}
    >
      <Star
        className={cn("h-4 w-4", watched && "fill-current")}
      />
      {withLabel ? (watched ? "Watching" : "Watch") : null}
    </Button>
  );
}

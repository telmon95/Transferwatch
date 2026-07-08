import { cn } from "@/lib/utils";
import type { Club } from "@/types";

/** Simple colored crest with the club's short initials. */
export function ClubCrest({
  club,
  className,
}: {
  club: Pick<Club, "shortName" | "crestColor">;
  className?: string;
}) {
  const letters = club.shortName
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 3)
    .join("")
    .toUpperCase();

  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white shadow-sm ring-1 ring-black/10",
        className,
      )}
      style={{ backgroundColor: club.crestColor }}
      aria-hidden
    >
      {letters}
    </span>
  );
}

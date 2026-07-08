import { cn } from "@/lib/utils";

/** Base skeleton block with an animated shimmer overlay. */
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "skeleton-shimmer rounded-md bg-muted",
        className,
      )}
      {...props}
    />
  );
}

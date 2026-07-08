import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Minimal `asChild` slot: merges the caller's props/className onto its single
 * child element. Covers our use-case of rendering buttons as links.
 */
export interface SlotProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const Slot = React.forwardRef<HTMLElement, SlotProps>(
  ({ children, className, ...props }, ref) => {
    if (!React.isValidElement(children)) return null;

    const child = children as React.ReactElement<
      Record<string, unknown> & { className?: string }
    >;

    return React.cloneElement(child, {
      ...props,
      ...child.props,
      ref,
      className: cn(className, child.props.className),
    });
  },
);
Slot.displayName = "Slot";

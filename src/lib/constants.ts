import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  GitCompareArrows,
  Home,
  Settings,
  Shield,
  Star,
  User,
  Users,
} from "lucide-react";

export const APP_NAME = "TransferHub";
export const APP_DESCRIPTION =
  "Track football transfers, clubs, and players. Compare talent and build your watchlist.";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Requires an authenticated user. */
  protected?: boolean;
}

/** Primary navigation shown in the navbar and mobile menu. */
export const NAV_ITEMS: NavItem[] = [
  { title: "Home", href: "/", icon: Home },
  { title: "Latest Transfers", href: "/transfers", icon: ArrowLeftRight },
  { title: "Clubs", href: "/clubs", icon: Shield },
  { title: "Players", href: "/players", icon: Users },
  { title: "Compare", href: "/compare", icon: GitCompareArrows },
  { title: "Watchlist", href: "/watchlist", icon: Star, protected: true },
];

/** Account-related links shown in the user menu / settings. */
export const ACCOUNT_NAV_ITEMS: NavItem[] = [
  { title: "Profile", href: "/profile", icon: User, protected: true },
  { title: "Settings", href: "/settings", icon: Settings, protected: true },
];

import Link from "next/link";
import { Trophy } from "lucide-react";
import { APP_NAME, ACCOUNT_NAV_ITEMS, NAV_ITEMS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Trophy className="h-4 w-4" />
              </span>
              {APP_NAME}
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              Your hub for football transfers, clubs, and players. Compare
              talent and track deals as they happen.
            </p>
          </div>

          <FooterColumn title="Explore" items={NAV_ITEMS.slice(0, 4)} />
          <FooterColumn title="Account" items={ACCOUNT_NAV_ITEMS} />

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {APP_NAME}. Sample data for
          demonstration purposes.
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { title: string; href: string }[];
}) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

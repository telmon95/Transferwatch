import type { Metadata } from "next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Container, PageHeader } from "@/components/layout/page-header";
import {
  AppearanceCard,
  NotificationCard,
} from "@/features/settings/components/preferences";
import { signOut } from "@/features/auth/actions";
import { getCurrentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your appearance, notifications, and account.",
};

export default async function SettingsPage() {
  const user = await getCurrentUser();
  const configured = isSupabaseConfigured();

  return (
    <Container className="space-y-8">
      <PageHeader
        title="Settings"
        description="Personalise your TransferHub experience."
      />

      <div className="mx-auto max-w-2xl space-y-6">
        <AppearanceCard />
        <NotificationCard />

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>
              {user
                ? "Manage your session."
                : configured
                  ? "Sign in to sync your data across devices."
                  : "Connect Supabase to enable accounts."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {user ? (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Signed in</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <form action={signOut}>
                  <Button variant="destructive" type="submit">
                    Sign out
                  </Button>
                </form>
              </div>
            ) : configured ? (
              <Button asChild>
                <Link href="/auth/login">Sign in</Link>
              </Button>
            ) : (
              <p className="text-sm text-muted-foreground">
                Authentication is currently disabled. Your appearance and
                notification preferences are saved locally on this device.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}

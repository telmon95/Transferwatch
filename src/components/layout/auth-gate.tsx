import Link from "next/link";
import { KeyRound, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Shown on protected pages when there is no authenticated user. Distinguishes
 * between "not signed in" and "Supabase not configured" so the app is usable
 * (and clearly explains itself) in every environment.
 */
export function AuthGate({ feature }: { feature: string }) {
  const configured = isSupabaseConfigured();

  return (
    <Card className="mx-auto max-w-lg">
      <CardContent className="flex flex-col items-center px-6 py-12 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          {configured ? (
            <Lock className="h-6 w-6 text-primary" />
          ) : (
            <KeyRound className="h-6 w-6 text-primary" />
          )}
        </div>
        <h2 className="text-lg font-semibold">
          {configured
            ? `Sign in to access your ${feature}`
            : "Authentication not configured"}
        </h2>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          {configured
            ? `Create a free account or sign in to manage your ${feature}.`
            : "Add your Supabase URL and anon key to the environment to enable accounts, profiles and cloud-synced watchlists."}
        </p>

        {configured ? (
          <div className="mt-6 flex gap-2">
            <Button asChild>
              <Link href="/auth/login">Sign in</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/auth/sign-up">Create account</Link>
            </Button>
          </div>
        ) : (
          <pre className="mt-6 w-full overflow-x-auto rounded-md bg-muted px-4 py-3 text-left text-xs text-muted-foreground">
            {`NEXT_PUBLIC_SUPABASE_URL=...\nNEXT_PUBLIC_SUPABASE_ANON_KEY=...`}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}

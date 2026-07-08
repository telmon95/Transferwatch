import type { Metadata } from "next";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container, PageHeader } from "@/components/layout/page-header";
import { AuthGate } from "@/components/layout/auth-gate";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { getProfile } from "@/features/profile/actions";
import { getClubs } from "@/features/clubs/api";
import { CLUB_MAP } from "@/lib/mock/clubs";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your TransferHub profile.",
};

export default async function ProfilePage() {
  const profile = await getProfile();

  if (!profile) {
    return (
      <Container className="space-y-8">
        <PageHeader title="Profile" description="Manage your account details." />
        <AuthGate feature="profile" />
      </Container>
    );
  }

  const clubs = await getClubs();
  const favourite = profile.favouriteClubId
    ? CLUB_MAP.get(profile.favouriteClubId)
    : null;

  return (
    <Container className="space-y-8">
      <PageHeader title="Profile" description="Manage your account details." />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center pt-8 text-center">
            <Avatar
              name={profile.fullName ?? profile.email}
              src={profile.avatarUrl}
              className="h-20 w-20 text-xl"
            />
            <h2 className="mt-4 text-lg font-semibold">
              {profile.fullName ?? "TransferHub member"}
            </h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
            {favourite ? (
              <Badge variant="secondary" className="mt-3">
                Supports {favourite.shortName}
              </Badge>
            ) : null}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Edit profile</CardTitle>
          </CardHeader>
          <CardContent>
            <ProfileForm profile={profile} clubs={clubs} />
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}

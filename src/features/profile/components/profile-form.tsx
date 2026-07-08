"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import {
  updateProfile,
  type ProfileState,
} from "@/features/profile/actions";
import type { Club, Profile } from "@/types";

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Saving…" : "Save changes"}
    </Button>
  );
}

export function ProfileForm({
  profile,
  clubs,
}: {
  profile: Profile;
  clubs: Club[];
}) {
  const [state, formAction] = useActionState<ProfileState, FormData>(
    updateProfile,
    {},
  );

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="fullName">Full name</Label>
        <Input
          id="fullName"
          name="fullName"
          defaultValue={profile.fullName ?? ""}
          placeholder="Your name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="favouriteClubId">Favourite club</Label>
        <Select
          id="favouriteClubId"
          name="favouriteClubId"
          defaultValue={profile.favouriteClubId ?? ""}
        >
          <option value="">No club selected</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          name="bio"
          defaultValue={profile.bio ?? ""}
          placeholder="Tell us about the football you follow…"
        />
      </div>

      {state.error ? (
        <p className="flex items-center gap-2 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          {state.message}
        </p>
      ) : null}

      <SaveButton />
    </form>
  );
}

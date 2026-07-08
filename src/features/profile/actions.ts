"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types";

/** Load the current user's profile row, creating a default shape if absent. */
export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return {
    id: user.id,
    email: user.email ?? "",
    fullName: data?.full_name ?? (user.user_metadata.full_name as string) ?? null,
    favouriteClubId: data?.favourite_club_id ?? null,
    bio: data?.bio ?? null,
    avatarUrl: data?.avatar_url ?? null,
  };
}

export interface ProfileState {
  error?: string;
  message?: string;
}

export async function updateProfile(
  _prev: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const supabase = await createClient();
  if (!supabase) {
    return { error: "Authentication is not configured." };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You must be signed in." };

  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    email: user.email ?? "",
    full_name: String(formData.get("fullName") ?? "") || null,
    favourite_club_id: String(formData.get("favouriteClubId") ?? "") || null,
    bio: String(formData.get("bio") ?? "") || null,
    updated_at: new Date().toISOString(),
  });

  if (error) return { error: error.message };

  revalidatePath("/profile");
  return { message: "Profile updated." };
}

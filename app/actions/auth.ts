"use server";

import { signOut as authkitSignOut } from "@workos-inc/authkit-nextjs";

export async function signOutAction() {
  await authkitSignOut({ returnTo: "/" });
}

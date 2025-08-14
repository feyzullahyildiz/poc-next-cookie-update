"use server";

import { cookies } from "next/headers";

export const signOut = async () => {
  const cookie = await cookies();
  cookie.delete("accessToken");
};

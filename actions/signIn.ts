"use server";

import { cookies } from "next/headers";

export const signIn = async () => {
  const cookie = await cookies();
  cookie.set("accessToken", "initial_token");
};

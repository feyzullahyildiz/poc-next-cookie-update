"use server";

import { cookies } from "next/headers";

export const refreshToken = async () => {
  const cookie = await cookies();
  cookie.set("accessToken", "a_token_" + new Date().getTime()); // Simulate a new token with a timestamp
};

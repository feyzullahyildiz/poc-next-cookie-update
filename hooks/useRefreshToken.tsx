"use client";

import { refreshToken } from "@/actions/refreshToken";
import { useMySession } from "./useMySession";
import { useTicker } from "./useTimer";

export const useRefreshToken = () => {
  const session = useMySession();
  const timeRate = session ? 5 : 0;
  useTicker(timeRate, () => {
    // Logic to refresh the token
    console.log("Refreshing token...");
    refreshToken();
    // This is where you would call your refresh token action
    // You can add your token refresh logic here
  });
  return null;
};

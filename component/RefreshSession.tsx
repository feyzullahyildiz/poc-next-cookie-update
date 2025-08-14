"use client";
import { useRefreshToken } from "@/hooks/useRefreshToken";

export const RefreshSession = () => {
  useRefreshToken();
  return null;
};

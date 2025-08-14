import { cookies } from "next/headers";

import { MySession } from "@/types/Session";

export const getServerSession = async (): Promise<MySession | null> => {
  const cookie = await cookies();
  const token = cookie.get("accessToken");
  if (token && token.value) {
    return {
      accessToken: token.value,
    };
  }
  return null;
};

import { cookies } from "next/headers";

export const getServerSession = async () => {
  const cookie = await cookies();
  return cookie;
};

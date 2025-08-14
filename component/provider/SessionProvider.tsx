"use client";

import React, { FC } from "react";

import { MySessionContext } from "@/context/MySessionContext";
import { MySession } from "@/types/Session";

interface Props {
  children: React.ReactNode;
  session: MySession | null;
}
export const SessionProvider: FC<Props> = ({ children, session }) => {
  return (
    <MySessionContext.Provider value={session}>
      {children}
    </MySessionContext.Provider>
  );
};

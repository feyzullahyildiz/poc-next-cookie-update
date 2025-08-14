"use client";

import React from "react";

import { signIn } from "@/actions/signIn";
import { signOut } from "@/actions/signOut";
import { useMySession } from "@/hooks/useMySession";

import { Button } from "@/components/ui/button";

export const Header = () => {
  const session = useMySession();

  console.log("session", session);

  return (
    <div className="bg-accent ">
      <div className=" min-h-18 container mx-auto flex items-center justify-between">
        {session ? (
          <>
            <div>Hoşgeldin {session.accessToken}</div>
            <Button onClick={() => signOut()}>Çıkış Yap</Button>
          </>
        ) : (
          <>
            <div />
            <Button onClick={() => signIn()}>Giriş Yap</Button>
          </>
        )}
      </div>
    </div>
  );
};

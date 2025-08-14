"use client";

import { createContext } from "react";

import { MySession } from "@/types/Session";

export const MySessionContext = createContext<MySession | null>(null);

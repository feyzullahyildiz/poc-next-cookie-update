"use client";

import { useContext } from "react";

import { MySessionContext } from "@/context/MySessionContext";

export const useMySession = () => useContext(MySessionContext);

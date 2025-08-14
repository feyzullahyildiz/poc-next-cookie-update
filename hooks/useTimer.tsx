"use client";
import { useEffect, useRef } from "react";

export const useTicker = (tickRate = 60, cb: VoidFunction) => {
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  }, [cb]);
  useEffect(() => {
    if (tickRate <= 0) return;
    const timer = setInterval(() => {
      cbRef.current();
    }, tickRate * 1000);
    return () => clearInterval(timer);
  }, [tickRate]);
  return null;
};

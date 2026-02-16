"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ScrollContext = createContext(false);

export function useDocked() {
  return useContext(ScrollContext);
}

const DOCK_THRESHOLD = 320;

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY >= DOCK_THRESHOLD);
    onScroll(); // initial
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <ScrollContext.Provider value={docked}>
      {children}
    </ScrollContext.Provider>
  );
}

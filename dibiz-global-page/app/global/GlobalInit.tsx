"use client";

import { useEffect } from "react";
import { initGlobalLanding } from "./global-script";

/** Runs the international landing page behaviour once per visit (also safe under React strict mode). */
export default function GlobalInit() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".gl");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";
    initGlobalLanding();
  }, []);

  return null;
}

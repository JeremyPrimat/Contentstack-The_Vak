"use client";

import { useEffect } from "react";

/**
 * Conversion events for Personalize A/B tests: a click on an element (or inside one) marked with
 * data-personalize-event="<event key>" sends that event to Personalize for the current visitor.
 * The hero CTAs carry "hero_cta_click", the metric of the A/B test on the Vak Snow home.
 */
export function PersonalizeEvents({ projectUid }: { projectUid: string }) {
  useEffect(() => {
    let sdk: { triggerEvent: (key: string) => Promise<void> } | undefined;
    const ready = import("@contentstack/personalize-edge-sdk").then(async ({ default: Personalize }) => {
      sdk = await Personalize.init(projectUid);
      return sdk;
    });
    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest?.("[data-personalize-event]") as HTMLElement | null;
      const key = el?.dataset.personalizeEvent;
      if (!key) return;
      // Hero CTAs are internal links (client-side navigation, no unload), so the request completes.
      (sdk ? Promise.resolve(sdk) : ready).then((s) => s.triggerEvent(key)).catch(() => {});
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [projectUid]);
  return null;
}

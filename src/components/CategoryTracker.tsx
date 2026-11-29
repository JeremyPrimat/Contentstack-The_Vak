"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Last path counted, so React's double effects in development do not count one visit twice. */
let lastCounted = "";

/**
 * Behavioral personalization on a brand site: every visit of a category page (Jackets, Goggles…)
 * increments `category_views`. The count lives in a first-party cookie, which the proxy sends to
 * Personalize as a live attribute with every request, and is also stored in Personalize here.
 * On Vak Snow, the audience "Snow enthusiasts" matches from 2 visits and switches the home hero.
 * Reset: open any page with ?reset-demo (handled by the proxy).
 */
export function CategoryTracker({ projectUid }: { projectUid: string }) {
  const pathname = usePathname();
  useEffect(() => {
    if (lastCounted === pathname) return;
    lastCounted = pathname;
    const views = Number(document.cookie.match(/(?:^|; )vak_category_views=(\d+)/)?.[1] || 0) + 1;
    document.cookie = `vak_category_views=${views}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`;
    import("@contentstack/personalize-edge-sdk")
      .then(async ({ default: Personalize }) => (await Personalize.init(projectUid)).set({ category_views: views }))
      .catch(() => {});
  }, [projectUid, pathname]);
  return null;
}

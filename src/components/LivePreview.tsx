"use client";

import { useEffect } from "react";

type Props = { apiKey: string; environment: string; appHost: string; locale: string; mode: "preview" | "iframe" };

/**
 * Starts the Live Preview / Visual Builder SDK.
 * SSR mode: on every edit the CMS reloads the iframe with ?live_preview=…,
 * which the proxy routes to the uncached /preview tree.
 *
 * - Inside the CMS iframe (Live Preview panel, Visual Builder): full editing.
 * - On the preview site, outside the CMS (mode "preview"): the SDK shows its
 *   "Start Editing" button, which opens the current page in Visual Builder.
 *   The per-field hover edit buttons are excluded there: they open the form view.
 * - Production sites never render this component outside the iframe.
 */
export function LivePreview({ apiKey, environment, appHost, locale, mode }: Props) {
  useEffect(() => {
    const inIframe = window.self !== window.top;
    if (!inIframe && mode !== "preview") return;
    let cancelled = false;
    import("@contentstack/live-preview-utils").then(({ default: ContentstackLivePreview }) => {
      if (cancelled) return;
      ContentstackLivePreview.init({
        ssr: true,
        enable: true,
        mode: "builder",
        stackDetails: { apiKey, environment, branch: "main", locale },
        clientUrlParams: { host: appHost },
        editButton: { enable: true, exclude: ["outsideLivePreviewPortal"] },
        editInVisualBuilderButton: { enable: true, position: "bottom-right" },
      });
    });
    return () => {
      cancelled = true;
    };
  }, [apiKey, environment, appHost, locale, mode]);
  return null;
}

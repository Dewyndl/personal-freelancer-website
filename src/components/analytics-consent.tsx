"use client";
import { useState, useSyncExternalStore } from "react";

const key = "analytics-consent";
export function AnalyticsConsent() {
  const hasConsent = useSyncExternalStore(() => () => undefined, () => Boolean(localStorage.getItem(key)), () => true);
  const [dismissed, setDismissed] = useState(false);
  function choose(value: "granted" | "denied") { localStorage.setItem(key, value); document.cookie = `${key}=${value}; path=/; max-age=31536000; samesite=lax`; setDismissed(true); }
  if (hasConsent || dismissed) return null;
  return <aside className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#151515] p-5 shadow-2xl"><p className="font-bold">A small privacy choice</p><p className="mt-2 text-sm leading-6 text-[#a59f96]">This site can use anonymous analytics to understand what is useful. No tracking runs unless you allow it.</p><div className="mt-4 flex flex-wrap gap-3"><button className="button px-4 py-2 text-sm" onClick={() => choose("granted")}>Allow analytics</button><button className="button button-quiet px-4 py-2 text-sm" onClick={() => choose("denied")}>Decline</button></div></aside>;
}

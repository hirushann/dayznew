"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

export function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0 }))}
      className="hover:text-fg inline-flex items-center gap-2 transition-colors"
    >
      Back to top <ArrowUp className="size-4" />
    </button>
  );
}

const inSriLanka = () => Intl.DateTimeFormat().resolvedOptions().timeZone === site.timezone;

/** Sri Lanka sees the Sri Lanka branch, everyone else the NL headquarters. Server renders NL; the swap happens after hydration. */
export function RegionalAddress() {
  const sriLanka = useSyncExternalStore(
    () => () => {},
    inSriLanka,
    () => false,
  );
  const { headquarters: hq, address } = site;
  return sriLanka ? (
    <>
      <p className="micro-label">Sri Lanka branch</p>
      <address className="text-fg-muted mt-2 not-italic">
        {address.street}, {address.locality}
        <br />
        {address.region} {address.postalCode}, Sri Lanka
      </address>
    </>
  ) : (
    <>
      <p className="micro-label">Headquarters</p>
      <address className="text-fg-muted mt-2 not-italic">
        {hq.street} (geen bezoekadres)
        <br />
        {hq.postalCode} {hq.locality}, Netherlands
      </address>
    </>
  );
}

import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { onConsentChange } from "@/lib/consent";
import {
  getViewContentParameters,
  metaEvents,
} from "@/lib/analytics";
import {
  syncMetaPixelPermission,
  trackMetaEvent,
} from "@/lib/meta-pixel";

export function MetaPixel() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [advertisingAllowed, setAdvertisingAllowed] = useState(false);

  useEffect(() => {
    let active = true;
    const syncPermission = () => {
      void syncMetaPixelPermission().then((allowed) => {
        if (active) setAdvertisingAllowed(allowed);
      });
    };

    syncPermission();
    const unsubscribe = onConsentChange(syncPermission);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!advertisingAllowed) return;
    let active = true;

    void (async () => {
      const pageViewSent = await trackMetaEvent(metaEvents.pageView);
      if (active && pageViewSent && pathname === "/") {
        await trackMetaEvent(metaEvents.viewContent, getViewContentParameters());
      }
    })();

    return () => {
      active = false;
    };
  }, [advertisingAllowed, pathname]);

  return null;
}

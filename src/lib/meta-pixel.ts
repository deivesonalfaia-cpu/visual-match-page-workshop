import { canTrack } from "@/lib/consent";
import {
  createMetaEventId,
  isValidMetaPixelId,
  metaPixelId,
  type MetaEventName,
} from "@/lib/analytics";

const META_PIXEL_SCRIPT_URL = "https://connect.facebook.net/en_US/fbevents.js";

type MetaFbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: MetaFbq;
};

declare global {
  interface Window {
    fbq?: MetaFbq;
    _fbq?: MetaFbq;
  }
}

let pixelInitialized = false;

function createMetaPixel(): MetaFbq {
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, args);
    } else {
      fbq.queue.push(args);
    }
  } as MetaFbq;

  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = META_PIXEL_SCRIPT_URL;
  const firstScript = document.getElementsByTagName("script")[0];
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }

  return fbq;
}

function ensureMetaPixel(): MetaFbq | null {
  if (!isValidMetaPixelId(metaPixelId)) return null;
  const fbq = window.fbq ?? createMetaPixel();
  if (!pixelInitialized) {
    // Sem dados de usuário ou coleta automática de formulários.
    fbq("init", metaPixelId, {}, { agent: "lovable" });
    pixelInitialized = true;
  }
  return fbq;
}

export function revokeMetaPixelConsent() {
  window.fbq?.("consent", "revoke");
}

export async function syncMetaPixelPermission(): Promise<boolean> {
  const allowed = await canTrack("advertising");
  if (!allowed) revokeMetaPixelConsent();
  return allowed;
}

export async function trackMetaEvent(
  eventName: MetaEventName,
  parameters: Record<string, unknown> = {},
): Promise<boolean> {
  // A permissão é relida antes de cada evento, inclusive após uma revogação.
  if (!(await syncMetaPixelPermission())) return false;
  const fbq = ensureMetaPixel();
  if (!fbq) return false;
  fbq("consent", "grant");
  fbq("track", eventName, parameters, { eventID: createMetaEventId(eventName) });
  return true;
}

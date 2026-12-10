import { movexProduct } from "@/lib/movex-product";

// Pixel da Meta (Facebook/Instagram) confirmado pelo responsável da MOVEX PRO.
export const metaPixelId = "1164528089513763";
export const metaPixelContentId = "movex-pro-par";

export const metaEvents = {
  pageView: "PageView",
  viewContent: "ViewContent",
  initiateCheckout: "InitiateCheckout",
} as const;

export type MetaEventName = (typeof metaEvents)[keyof typeof metaEvents];

// O ID do pixel da Meta é sempre numérico: rejeitar outra forma evita injetar
// código arbitrário na página.
const PIXEL_ID_PATTERN = /^\d{1,20}$/;

export function isValidMetaPixelId(id: string): boolean {
  return PIXEL_ID_PATTERN.test(id);
}

function productParameters() {
  return {
    content_name: movexProduct.name,
    content_category: "Joelheiras esportivas",
    content_ids: [metaPixelContentId],
    content_type: "product",
    value: movexProduct.priceInCents / 100,
    currency: "BRL",
  };
}

export function getViewContentParameters() {
  return productParameters();
}

export function getInitiateCheckoutParameters() {
  return {
    ...productParameters(),
    // A oferta é um par; as duas unidades não viram dois itens de checkout.
    num_items: 1,
  };
}

export function createMetaEventId(eventName: MetaEventName): string {
  const uniquePart =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${eventName.toLowerCase()}-${uniquePart}`;
}

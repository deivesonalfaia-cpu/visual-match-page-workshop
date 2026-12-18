import { config } from "@/config";
export const metaPixelId = config.ID_PIXEL;
export const metaPixelContentId = "movex-pro";
export const metaEvents = { pageView: "PageView", viewContent: "ViewContent", initiateCheckout: "InitiateCheckout" } as const;
export type MetaEventName = (typeof metaEvents)[keyof typeof metaEvents];
export function isValidMetaPixelId(id: string) { return /^[0-9]{1,20}$/.test(id); }
function productParameters(value = config.PRECO_PAR / 100, units = 2) {
  return { content_name: config.product.name, content_category: "Joelheiras esportivas", content_ids: [metaPixelContentId], content_type: "product", value, currency: "BRL", num_items: units };
}
export const getViewContentParameters = () => productParameters();
export const getInitiateCheckoutParameters = (value = config.PRECO_PAR / 100, units = 2) => productParameters(value, units);
export function createMetaEventId(eventName: MetaEventName) {
  const uniquePart = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${eventName.toLowerCase()}-${uniquePart}`;
}

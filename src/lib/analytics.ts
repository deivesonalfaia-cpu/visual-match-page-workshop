import { config } from "@/config";
export const metaPixelId = config.pixel.ID_PIXEL;
export const metaPixelContentId = config.pixel.contentId;
export const metaEvents = { pageView: "PageView", viewContent: "ViewContent", initiateCheckout: "InitiateCheckout" } as const;
export type MetaEventName = (typeof metaEvents)[keyof typeof metaEvents];
export function isValidMetaPixelId(id: string) { return /^\d{1,20}$/.test(id); }
function productParameters() { return { content_name: config.product.name, content_category: "Joelheiras esportivas", content_ids: [metaPixelContentId], content_type: "product", value: config.prices.onePair / 100, currency: "BRL" }; }
export const getViewContentParameters = () => productParameters();
export const getInitiateCheckoutParameters = () => ({ ...productParameters(), num_items: 1 });
export function createMetaEventId(eventName: MetaEventName) {
 const uniquePart = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
 return `${eventName.toLowerCase()}-${uniquePart}`;
}
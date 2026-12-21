import { describe, expect, it } from "vitest";
import {
  getInitiateCheckoutParameters,
  getViewContentParameters,
  isValidMetaPixelId,
  metaEvents,
  metaPixelContentId,
  metaPixelId,
} from "@/lib/analytics";

describe("métricas do pixel da Meta", () => {
  it("usa o ID confirmado e os eventos cabíveis na página", () => {
    expect(metaPixelId).toBe("1164528089513763");
    expect(metaEvents).toEqual({
      pageView: "PageView",
      viewContent: "ViewContent",
      initiateCheckout: "InitiateCheckout",
    });
  });

  it("mede o produto com o preço aprovado de R$ 89,90", () => {
    expect(getViewContentParameters()).toEqual({
      content_name: "Joelheira de Compressão Ajustável MOVEX PRO",
      content_category: "Joelheiras esportivas",
      content_ids: [metaPixelContentId],
      content_type: "product",
      value: 89.9,
      currency: "BRL",
      num_items: 2,
    });
  });

  it("mede o início do checkout como um par, sem contar pagamento", () => {
    expect(metaEvents.initiateCheckout).toBe("InitiateCheckout");
    expect(metaEvents.initiateCheckout).not.toBe("Purchase");
    expect(getInitiateCheckoutParameters()).toMatchObject({
      content_ids: [metaPixelContentId],
      value: 89.9,
      currency: "BRL",
      num_items: 2,
    });
  });

  it("rejeita IDs de pixel não numéricos", () => {
    expect(isValidMetaPixelId(metaPixelId)).toBe(true);
    expect(isValidMetaPixelId("")).toBe(false);
    expect(isValidMetaPixelId("abc123")).toBe(false);
  });
});

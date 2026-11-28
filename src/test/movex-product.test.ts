import { describe, expect, it } from "vitest";
import { movexProduct } from "@/lib/movex-product";

describe("Oferta MOVEX PRO", () => {
  it("custa R$ 89,90 pelo par", () => expect(movexProduct.priceInCents).toBe(8990));
  it("inclui duas unidades", () => expect(movexProduct.units).toBe(2));
  it("tem tamanho único", () => expect(movexProduct.size).toBe("Tamanho único"));
  it("é preto e verde", () => expect(movexProduct.color).toBe("Preto e verde"));
  it("aguarda o checkout da parte 3", () => expect(movexProduct.checkoutUrl).toBeNull());
});
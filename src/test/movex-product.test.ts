import { describe, expect, it } from "vitest";
import { movexProduct, resolveCheckoutUrl } from "@/lib/movex-product";

describe("Oferta MOVEX PRO", () => {
  it("custa R$ 89,90 pelo par", () => expect(movexProduct.priceInCents).toBe(8990));
  it("inclui duas unidades", () => expect(movexProduct.units).toBe(2));
  it("tem tamanho único", () => expect(movexProduct.size).toBe("Tamanho único"));
  it("é preto e verde", () => expect(movexProduct.color).toBe("Preto e verde"));
  it("usa o checkout real confirmado em todos os botões", () =>
    expect(resolveCheckoutUrl(movexProduct.checkoutUrl)).toBe("https://pay.kaiross.com.br/MZI8indvfG7i"));
  it("mantém a compra indisponível sem URL real", () => expect(resolveCheckoutUrl(null)).toBeNull());
  it("não usa o marcador URL_CHECKOUT_CONFIRMAR como destino", () => expect(resolveCheckoutUrl("[URL_CHECKOUT_CONFIRMAR]")).toBeNull());
  it("preserva o mesmo checkout confirmado", () => expect(resolveCheckoutUrl("https://checkout.example.com/movex-pro")).toBe("https://checkout.example.com/movex-pro"));
});
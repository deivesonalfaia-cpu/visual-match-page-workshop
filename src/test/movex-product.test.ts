import { describe, expect, it } from "vitest";
import { movexProduct, resolveCheckoutUrl } from "@/lib/movex-product";

describe("Oferta MOVEX PRO", () => {
  it("custa R$ 89,90 pelo par", () => expect(movexProduct.priceInCents).toBe(8990));
  it("inclui duas unidades", () => expect(movexProduct.units).toBe(2));
  it("tem tamanho único", () => expect(movexProduct.size).toBe("Tamanho único"));
  it("é preto e verde", () => expect(movexProduct.color).toBe("Preto e verde"));
  it("tem duas tiras ajustáveis por joelheira", () => expect(movexProduct.strapsPerUnit).toBe(2));
  it("oferece Pix com aprovação imediata", () => expect(movexProduct.pixImmediateApproval).toBe(true));
  it("permite cartão em até 12x", () => expect(movexProduct.cardInstallments).toBe(12));
  it("oferece devolução em até 7 dias após o recebimento", () => expect(movexProduct.returnWindowDays).toBe(7));
  it("calcula frete e prazo pelo CEP no checkout", () => expect(movexProduct.deliveryInfo).toBe("Frete e prazo calculados pelo CEP no checkout"));
  it("usa o checkout real confirmado em todos os botões", () =>
    expect(resolveCheckoutUrl(movexProduct.checkoutUrl)).toBe("https://pay.kaiross.com.br/MZI8indvfG7i"));
  it("mantém a compra indisponível sem URL real", () => expect(resolveCheckoutUrl(null)).toBeNull());
  it("não usa o marcador URL_CHECKOUT_CONFIRMAR como destino", () => expect(resolveCheckoutUrl("[URL_CHECKOUT_CONFIRMAR]")).toBeNull());
  it("preserva o mesmo checkout confirmado", () => expect(resolveCheckoutUrl("https://checkout.example.com/movex-pro")).toBe("https://checkout.example.com/movex-pro"));
});
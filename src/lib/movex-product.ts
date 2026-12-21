export const movexStore = {
  name: "MOVEX PRO",
  whatsappDisplay: "(93) 99112-5723",
  whatsappUrl: "https://wa.me/5593991125723",
};

export const movexProduct = {
  name: "Joelheira Esportiva de Compressão Ajustável MOVEX PRO",
  units: 2,
  size: "Tamanho único",
  color: "Preto e verde",
  strapsPerUnit: 2,
  priceInCents: 8990,
  pixImmediateApproval: true,
  cardInstallments: 12,
  returnWindowDays: 7,
  deliveryInfo: "Frete e prazo calculados pelo CEP no checkout",
  checkoutUrl: "https://pay.kaiross.com.br/MZI8indvfG7i",
};

export function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(priceInCents / 100);
}

export function resolveCheckoutUrl(url: string | null): string | null {
  if (!url || url.includes("URL_CHECKOUT_CONFIRMAR")) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}
export const movexProduct = {
  name: "Joelheira Esportiva de Compressão Ajustável MOVEX PRO",
  units: 2,
  size: "Tamanho único",
  color: "Preto e verde",
  priceInCents: 8990,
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
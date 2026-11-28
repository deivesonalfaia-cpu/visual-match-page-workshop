export const movexProduct = {
  name: "Joelheira Esportiva de Compressão Ajustável MOVEX PRO",
  units: 2,
  size: "Tamanho único",
  color: "Preto e verde",
  priceInCents: 8990,
  checkoutUrl: null as string | null,
};

export function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(priceInCents / 100);
}
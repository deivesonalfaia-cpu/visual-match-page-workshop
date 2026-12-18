export const config = {
  brand: {
    name: "MOVEX PRO",
    whatsappDisplay: "(93) 99112-5723",
    whatsappUrl: "https://wa.me/5593991125723",
    cnpj: "[PREENCHER]",
    logoUrl: "",
  },
  product: {
    name: "Joelheira de Compressão Ajustável MOVEX PRO",
    size: "Tamanho único",
    color: "Preto e verde",
    unitsPerPair: 2,
    strapsPerKnee: 2,
    returnDays: 7,
    installments: 12,
    freeShipping: true,
    deliveryTime: "[PREENCHER: ex. 5 a 10 dias úteis]",
    material: "",
  },
  prices: {
    onePair: 8990,
    twoPairs: 15990, // provisório: confirme antes de anunciar
    threePairs: 21990, // provisório: confirme antes de anunciar
    crossedOnePair: 0, // preencher somente após confirmar preço de referência real
    crossedTwoPairs: 0, // preencher somente com preço de referência real
    crossedThreePairs: 0, // preencher somente com preço de referência real
  },
  checkout: {
    onePair: "https://pay.kaiross.com.br/MZI8indvfG7i",
    twoPairs: "https://pay.kaiross.com.br/MZI8indvfG7i",
    threePairs: "https://pay.kaiross.com.br/MZI8indvfG7i",
  },
  offer: {
    endsEveryDayAt: "23:59:59",
    label: "OFERTA ESPECIAL • PAR COM 2 JOELHEIRAS • FRETE GRÁTIS PARA TODO O BRASIL",
  },
  ID_PIXEL: "",\n  CNPJ: "[PREENCHER]",\n  PRAZO_ENTREGA: "[PREENCHER: ex. 5 a 10 dias úteis]",\n  AVALIACAO_NOTA: "",\n  AVALIACAO_TOTAL: "",\n  BONUS_ATIVO: false,\n  pixel: { contentId: "movex-pro-par" },
  reviews: { AVALIACAO_NOTA: "", AVALIACAO_TOTAL: "" },
  socialVideos: [] as Array<{ title: string; name: string; city: string; url: string; poster?: string }>,
  testimonials: [] as Array<{ quote: string; name: string; city: string; photo?: string }>,
  bonus: {
    BONUS_ATIVO: false,
    ebookTitle: "[PREENCHER: título do e-book]",
    videoTitle: "[PREENCHER: título do mini-treino]",
  },
  faq: { slipAnswer: "", materialAnswer: "" },
  seals: { reclameAquiUrl: "", secureSiteUrl: "" },
  policies: { returnsUrl: "", deliveryUrl: "" },
  copy: {
    heroTitle: "Mais suporte para os dois joelhos. Em um único par.",
    heroSubtitle: "Duas joelheiras de compressão ajustável, uma para cada joelho, com tiras de velcro para regular o encaixe ao seu conforto.",
    benefitsTitle: "Por que a MOVEX PRO?",
    dailyTitle: "Do trabalho à caminhada, ajuste ao seu ritmo",
    adjustmentTitle: "Ajuste a compressão ao seu conforto",
    offersTitle: "Escolha o seu kit",
    bonusTitle: "Bônus grátis na compra",
    testimonialsTitle: "Quem usa, recomenda",
    guaranteeTitle: "Garantia de 7 dias",
    finalTitle: "Ajuste o suporte ao seu dia.",
  },
} as const;

export const formatBRL = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

export const installmentValue = (cents: number) =>
  formatBRL(Math.round(cents / config.product.installments));

export const savingsPercent = (reference: number, current: number) =>
  reference > current ? Math.round((1 - current / reference) * 100) : 0;

export function dailyOfferDeadline(now = new Date()) {
  const deadline = new Date(now);
  const [h, m, s] = config.offer.endsEveryDayAt.split(":").map(Number);
  deadline.setHours(h ?? 23, m ?? 59, s ?? 59, 999);
  if (now >= deadline) deadline.setDate(deadline.getDate() + 1);
  return deadline;
}

export function withTrackingParams(url: string) {
  if (typeof window === "undefined") return url;
  try {
    const target = new URL(url);
    const source = new URLSearchParams(window.location.search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid"]) {
      const value = source.get(key);
      if (value && !target.searchParams.has(key)) target.searchParams.set(key, value);
    }
    return target.toString();
  } catch {
    return url;
  }
}

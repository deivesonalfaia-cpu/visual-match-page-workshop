export const config = {
  brand: {
    name: "MOVEX PRO",
    whatsappDisplay: "(93) 99112-5723",
    whatsappUrl: "https://wa.me/5593991125723",
    cnpj: "[PREENCHER]",
    logoUrl: "",
  },
  product: {
    name: "Joelheira Esportiva de Compressão Ajustável MOVEX PRO",
    size: "Tamanho único",
    color: "Preto e verde",
    unitsPerPair: 2,
    strapsPerKnee: 2,
    returnDays: 7,
    installments: 12,
    freeShipping: true,
    deliveryTime: "[PREENCHER: ex. 5 a 10 dias úteis]",
  },
  prices: {
    onePair: 8990,
    twoPairs: 15990,
    threePairs: 21990,
    crossedOnePair: 14990,
  },
  checkout: {
    onePair: "https://pay.kaiross.com.br/MZI8indvfG7i",
    twoPairs: "https://pay.kaiross.com.br/MZI8indvfG7i",
    threePairs: "https://pay.kaiross.com.br/MZI8indvfG7i",
  },
  offer: {
    // O contador termina às 23h59 no horário local e reinicia no próximo dia.
    endsEveryDayAt: "23:59:59",
    label: "OFERTA ESPECIAL • PAR COM 2 JOELHEIRAS • FRETE GRÁTIS PARA TODO O BRASIL",
  },
  pixel: {
    // Preencha com o ID numérico do Pixel para ativar os eventos.
    ID_PIXEL: "",
    contentId: "movex-pro-par",
  },
  reviews: {
    AVALIACAO_NOTA: "",
    AVALIACAO_TOTAL: "",
  },
  socialVideos: [] as Array<{ title: string; name: string; city: string; url: string; poster?: string }>,
  testimonials: [] as Array<{ quote: string; name: string; city: string; photo?: string }>,
  bonus: {
    BONUS_ATIVO: false,
    ebookTitle: "[PREENCHER: título do e-book]",
    videoTitle: "[PREENCHER: título do mini-treino]",
  },
  faq: {
    slipAnswer: "",
    materialAnswer: "",
  },
  seals: {
    reclameAquiUrl: "",
    secureSiteUrl: "",
  },
  policies: {
    returnsUrl: "",
    deliveryUrl: "",
  },
  copy: {
    heroTitle: "Mais suporte para os dois joelhos. Em um único par.",
    heroSubtitle: "Duas joelheiras de compressão ajustável, uma para cada joelho, com tiras de velcro para regular o encaixe ao seu conforto.",
    benefitsTitle: "Por que a MOVEX PRO?",
    dailyTitle: "Do trabalho à caminhada, ajuste ao seu ritmo",
    adjustmentTitle: "Ajuste a compressão ao seu conforto",
    offersTitle: "Escolha o seu kit",
    bonusTitle: "Bônus grátis na compra",
    testimonialsTitle: "Quem já escolheu a MOVEX PRO",
    guaranteeTitle: "Você tem 7 dias para avaliar sua compra",
    finalTitle: "Ajuste o suporte ao seu dia.",
  },
} as const;

export function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

export function installmentValue(cents: number): string {
  return formatBRL(Math.round(cents / config.product.installments));
}

export function savingsPercent(referenceCents: number, priceCents: number): number {
  if (referenceCents <= 0 || priceCents >= referenceCents) return 0;
  return Math.round((1 - priceCents / referenceCents) * 100);
}

export function dailyOfferDeadline(now = new Date()): Date {
  const deadline = new Date(now);
  const [hours, minutes, seconds] = config.offer.endsEveryDayAt.split(":").map(Number);
  deadline.setHours(hours ?? 23, minutes ?? 59, seconds ?? 59, 999);
  return deadline;
}

export function withTrackingParams(checkoutUrl: string): string {
  if (typeof window === "undefined") return checkoutUrl;
  try {
    const target = new URL(checkoutUrl);
    const current = new URLSearchParams(window.location.search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid"]) {
      const value = current.get(key);
      if (value && !target.searchParams.has(key)) target.searchParams.set(key, value);
    }
    return target.toString();
  } catch {
    return checkoutUrl;
  }
}

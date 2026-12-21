export const config = {
  brand: {
    name: "MOVEX PRO",
    whatsappDisplay: "(93) 99112-5723",
    whatsappUrl: "https://wa.me/5593991125723",
    logoUrl: "",
  },
  product: {
    name: "Joelheira de Compressão Ajustável MOVEX PRO",
    size: "Tamanho único",
    color: "Preto e verde",
    unitsPerPair: 2,
    strapsPerKnee: 2,
    returnDays: 7,
    PARCELAS: 12,
    freeShipping: true,
  },
  PRECO_UNIDADE: 5990,
  PRECO_PAR: 8990,
  PARCELA_PAR: 933,
  PARCELA_UNIDADE: 616,
  LINK_CHECKOUT_UNIDADE: "https://pay.kaiross.com.br/nJKHd1lRla4D",
  LINK_CHECKOUT_PAR: "https://pay.kaiross.com.br/MZI8indvfG7i",
  PRECO_RISCADO_UNIDADE: "",
  DATA_LIMITE_OFERTA: "23:59:59",
  PRAZO_ENTREGA: "[PREENCHER: ex. 5 a 10 dias úteis]",
  CNPJ: "[PREENCHER]",
  AVALIACAO_NOTA: "",
  AVALIACAO_TOTAL: "",
  BONUS_ATIVO: false,
  ID_PIXEL: "1164528089513763",
  VIDEOS_CLIENTES: [] as Array<{ title?: string; name: string; city: string; url: string; poster?: string }>,
  DEPOIMENTOS: [] as Array<{ quote: string; name: string; city: string; photo?: string }>,
  SELOS: [] as Array<{ name: string; url: string }>,
  BONUS: {
    ebookTitle: "",
    ebookValue: "",
    videoTitle: "",
    videoValue: "",
  },
  policies: { returnsUrl: "", deliveryUrl: "" },
  copy: {
    heroTitle: "Mais suporte para os dois joelhos. Em um único par.",
    heroSubtitle: "Duas joelheiras de compressão ajustável, uma para cada joelho, com tiras de velcro para regular o encaixe ao seu conforto.",
    benefitsTitle: "Por que a MOVEX PRO?",
    dailyTitle: "Do trabalho à caminhada, ajuste ao seu ritmo",
    adjustmentTitle: "Ajuste a compressão ao seu conforto",
    offersTitle: "Escolha a sua opção",
    bonusTitle: "Bônus grátis na compra",
    testimonialsTitle: "Quem usa, recomenda",
    guaranteeTitle: "Garantia de 7 dias",
    finalTitle: "Ajuste o suporte ao seu dia.",
  },
} as const;

export const PRECO_RISCADO_PAR = config.PRECO_UNIDADE * 2;
export const ECONOMIA_PAR_PERCENTUAL = Math.round(((PRECO_RISCADO_PAR - config.PRECO_PAR) / PRECO_RISCADO_PAR) * 100);
export const PRECO_POR_JOELHEIRA = config.PRECO_PAR / 2;

export const formatBRL = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

export function dailyOfferDeadline(now = new Date()) {
  const deadline = new Date(now);
  const [h, m, s] = config.DATA_LIMITE_OFERTA.split(":").map(Number);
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

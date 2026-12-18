import { createFileRoute } from "@tanstack/react-router";
import { Check, CreditCard, Gift, RotateCcw, ShieldCheck, Truck, Zap, SlidersHorizontal, Footprints, PackageCheck } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { PurchaseButton } from "@/components/purchase-button";
import { ProductFaq } from "@/components/product-faq";
import { ProductFooter } from "@/components/product-footer";
import { BenefitCards } from "@/components/benefit-cards";
import { KitOffers } from "@/components/kit-offers";
import { SocialProof, Testimonials } from "@/components/social-proof";
import { BonusCards } from "@/components/bonus-cards";
import { Guarantee } from "@/components/guarantee";
import { MobileStickyBuy } from "@/components/mobile-sticky-buy";
import { config, formatBRL, installmentValue } from "@/config";
import product from "@/assets/movex-produto.jpg.asset.json";
import pair from "@/assets/movex-par.jpg.asset.json";
import activity from "@/assets/movex-em-atividade.webp.asset.json";\nimport product from "@/assets/movex-produto.jpg.asset.json";\nimport supportInUse from "@/assets/movex-suporte-em-uso.png.asset.json";
import supportInUse from "@/assets/movex-suporte-em-uso.png.asset.json";
import adjustmentDetails from "@/assets/movex-detalhes-ajuste.avif.asset.json";

export const Route = createFileRoute("/")({
 head: () => ({ meta: [
  { title: "MOVEX PRO — Par de Joelheiras de Compressão Ajustável | R$ 89,90" },
  { name: "description", content: "Par com 2 joelheiras MOVEX PRO, compressão ajustável e suporte para acompanhar sua rotina. Frete grátis para todo o Brasil." },
  { property: "og:title", content: "MOVEX PRO — Mais suporte para os dois joelhos" },
  { property: "og:description", content: "Duas joelheiras ajustáveis, uma para cada joelho. Conheça a MOVEX PRO." },
  { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Index,
});

const benefits = [
 {icon:SlidersHorizontal,title:"Compressão ajustável",text:"Regule o encaixe com as tiras e encontre uma sensação de firmeza confortável."},
 {icon:ShieldCheck,title:"2 tiras de velcro por joelheira",text:"Ajuste firme sem apertar demais: regule aos poucos ao seu conforto."},
 {icon:PackageCheck,title:"Um par completo",text:"Duas unidades: uma joelheira para cada joelho."},
 {icon:SlidersHorizontal,title:"Tamanho único ajustável",text:"As tiras de velcro ajudam a adaptar o encaixe."},
 {icon:Footprints,title:"Para o dia a dia",text:"Suporte para caminhar, subir escadas, ficar em pé e treinar."},
];
const faqJsonLdNote = "As respostas do FAQ são estruturadas no próprio componente para SEO.";

function Index() {
 const ratingReady = config.reviews.AVALIACAO_NOTA.trim() !== "" && config.reviews.AVALIACAO_TOTAL.trim() !== "";
 return <>
  <main>
   <section className="hero-section" aria-labelledby="hero-title">
    <div className="page-width hero-grid">
     <div className="hero-intro">
      <p className="eyebrow">MOVEX PRO • SUPORTE AJUSTÁVEL</p>
      <h1 id="hero-title">{config.copy.heroTitle}</h1>
      <p className="hero-subtitle">{config.copy.heroSubtitle}</p>
      <ProductGallery />
      <div className="hero-trust-line"><span>Pix com aprovação imediata</span><span>Cartão em até {config.product.installments}x</span><span>Frete grátis</span><span>Devolução em até 7 dias</span></div>
      {ratingReady && <p className="customer-rating"><strong>★ {config.reviews.AVALIACAO_NOTA}/5</strong> • {config.reviews.AVALIACAO_TOTAL} avaliações</p>}
      <div className="hero-offer"><p className="hero-price">{formatBRL(config.prices.onePair)} <small>o par (2 unidades)</small></p><PurchaseButton /></div>
     </div>
    </div>
   </section>

   <section className="content-section social-section" aria-labelledby="social-title">
    <div className="page-width"><h2 id="social-title">Quem usa, recomenda</h2><SocialProof /></div>
   </section>

   <section className="content-section benefits-section" aria-labelledby="benefits-title">
    <div className="page-width"><h2 id="benefits-title">{config.copy.benefitsTitle}</h2><BenefitCards /><div className="product-image-pair"><img src={product.url} alt="Joelheira MOVEX PRO em detalhe" width={900} height={900} loading="lazy"/><img src={supportInUse.url} alt="Joelheira MOVEX PRO em uso" width={900} height={900} loading="lazy"/></div></div>
   </section>

   <section className="content-section routine-section" aria-labelledby="routine-title">
    <div className="page-width editorial-grid">
     <div className="section-copy"><h2 id="routine-title">{config.copy.dailyTitle}</h2><p>Do trabalho à caminhada, a MOVEX PRO acompanha os momentos em que você busca suporte e sensação de firmeza. Ajuste ao seu ritmo e ao seu conforto.</p></div>
     <figure className="editorial-image"><img src={activity.url} alt="MOVEX PRO sendo utilizada em uma atividade do dia a dia" width={1254} height={1254} loading="lazy" /></figure>
    </div>
   </section>

   <section className="content-section adjustment-section" aria-labelledby="adjustment-title">
    <div className="page-width editorial-grid">
     <figure className="editorial-image"><img src={adjustmentDetails.url} alt="Detalhe das tiras de velcro ajustáveis da joelheira MOVEX PRO" width={1254} height={1254} loading="lazy" /></figure>
     <div className="section-copy"><h2 id="adjustment-title">{config.copy.adjustmentTitle}</h2><p>Um ajuste simples, feito aos poucos, para buscar firmeza sem apertar em excesso.</p><ol className="adjustment-steps"><li><strong>1.</strong> Posicione a joelheira.</li><li><strong>2.</strong> Envolva as duas tiras.</li><li><strong>3.</strong> Prenda o velcro e regule aos poucos.</li></ol></div>
    </div>
   </section>

   <section className="content-section offers-section" id="ofertas" aria-labelledby="offers-title">
    <div className="page-width"><h2 id="offers-title">{config.copy.offersTitle}</h2><p className="section-lead">Escolha a quantidade que faz sentido para você.</p><KitOffers /><p className="offer-deadline-note">Condição diária válida até hoje, às 23h59 (horário de Brasília). A contagem reinicia automaticamente.</p></div>
   </section>

   {config.bonus.BONUS_ATIVO && <section className="content-section bonus-section" aria-labelledby="bonus-title"><div className="page-width"><h2 id="bonus-title">{config.copy.bonusTitle}</h2><BonusCards /></div></section>}

   <section className="content-section testimonials-section" aria-labelledby="testimonials-title">
    <div className="page-width"><h2 id="testimonials-title">{config.copy.testimonialsTitle}</h2><Testimonials /></div>
   </section>

   <section className="content-section guarantee-section"><div className="page-width"><Guarantee /></div></section>

   <section className="content-section final-offer-section" aria-labelledby="final-title">
    <div className="page-width final-offer-grid">
     <div className="section-copy"><h2 id="final-title">{config.copy.finalTitle}</h2><p>Um par completo, com duas joelheiras de compressão ajustável para acompanhar suas atividades.</p><p className="final-price">{formatBRL(config.prices.onePair)} <small>o par</small></p><p className="final-installments">{config.product.installments}x de {installmentValue(config.prices.onePair)}</p><PurchaseButton /></div>
     <figure className="editorial-image"><img src={pair.url} alt="Par MOVEX PRO com duas joelheiras nas cores preto e verde" width={1254} height={1254} loading="lazy"/></figure>
    </div>
   </section>
   <ProductFaq />
  </main>
  <ProductFooter />
  <MobileStickyBuy />
 </>;
}

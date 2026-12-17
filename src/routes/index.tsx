import { createFileRoute } from "@tanstack/react-router";
import { Check, CreditCard, MoveUpRight, RotateCcw, ShieldCheck, Truck, Zap } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { PurchaseButton } from "@/components/purchase-button";
import { ProductFaq } from "@/components/product-faq";
import { ProductFooter } from "@/components/product-footer";
import { formatPrice, movexProduct } from "@/lib/movex-product";
import product from "@/assets/movex-produto.jpg.asset.json";
import pair from "@/assets/movex-par.jpg.asset.json";
import activity from "@/assets/movex-em-atividade.webp.asset.json";
import supportInUse from "@/assets/movex-suporte-em-uso.png.asset.json";
import adjustmentDetails from "@/assets/movex-detalhes-ajuste.avif.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "MOVEX PRO — Par de Joelheiras de Compressão Ajustável | R$ 89,90" },
    { name: "description", content: "Par com 2 joelheiras MOVEX PRO e tiras ajustáveis por R$ 89,90. Pix com aprovação imediata e devolução em até 7 dias após o recebimento." },
    { property: "og:title", content: "MOVEX PRO — Par de Joelheiras de Compressão Ajustável | R$ 89,90" },
    { property: "og:description", content: "Par com 2 unidades, tiras ajustáveis, Pix com aprovação imediata e devolução em até 7 dias após o recebimento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const trustItems = [
  { icon: Zap, text: "Pix com aprovação imediata" },
  { icon: CreditCard, text: `Cartão em até ${movexProduct.cardInstallments}x` },
  { icon: RotateCcw, text: `Devolução em até ${movexProduct.returnWindowDays} dias após o recebimento` },
  { icon: Truck, text: movexProduct.deliveryInfo },
];

function Index() {
  return (
    <>
    <main>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="page-width hero-grid">
          <div className="hero-intro">
            <h1 id="hero-title">Mais suporte para os dois joelhos. <span>Em um único par.</span></h1>
            <p className="hero-subtitle">Você recebe duas joelheiras com compressão ajustável — uma para cada joelho. Regule as tiras com velcro ao seu conforto.</p>
            <p className="scarcity-note">⚠️ ATENÇÃO: Essa condição promocional pode sair do ar a qualquer momento devido à alta demanda.</p>
            <div className="customer-rating" aria-label="Muito bem avaliada pelos clientes"><div className="customer-rating__stars" aria-hidden="true">★★★★★</div><p>Muito bem avaliada pelos clientes</p></div>
          </div>
          <ProductGallery />
          <div className="hero-offer">
            <div className="product-facts"><span>2 unidades — uma para cada joelho.</span><span>{movexProduct.size}.</span><span>{movexProduct.color}.</span></div>
            <div className="price">{formatPrice(movexProduct.priceInCents)}<span className="price-suffix"> pelo par (2 unidades)</span></div>
            <PurchaseButton />
            <ul className="trust-strip" aria-label="Condições de compra">
              {trustItems.map(({ icon: Icon, text }) => <li key={text}><Icon aria-hidden="true" /><span>{text}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section problem-section" aria-labelledby="problem-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><h2 id="problem-title">Seu dia é cheio de movimento. Falta de firmeza não precisa atrapalhar sua rotina.</h2><p>Passar horas em pé, caminhar, subir escadas ou praticar atividade física pode deixar você com vontade de ter mais suporte nos joelhos. A MOVEX PRO foi pensada para acompanhar esses momentos com compressão ajustável e sensação de firmeza — sem complicar seu dia.</p></div>
          <figure className="editorial-image"><img src={supportInUse.url} alt="Joelheira MOVEX PRO em uso durante atividade física" width={1254} height={1254} loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section solution-section" aria-labelledby="solution-title">
        <div className="page-width editorial-grid">
          <div className="section-copy">
            <h2 id="solution-title">Por que a MOVEX PRO é única?</h2>
            <p>Ela reúne em um só produto o que faz diferença na hora de buscar suporte para os joelhos: um par completo, ajuste personalizado e praticidade para acompanhar sua rotina.</p>
            <ul className="details-list">
              {[
                "Par completo: duas joelheiras para dar suporte aos dois joelhos, sem precisar comprar unidades separadas.",
                "Ajuste do seu jeito: duas tiras com velcro em cada joelheira permitem regular a compressão ao seu conforto.",
                "Mais liberdade na rotina: coloque, ajuste e use em caminhadas, no trabalho ou durante atividades físicas."
              ].map((detail) => <li key={detail}><Check aria-hidden="true" />{detail}</li>)}
            </ul>
            <p>Uma solução prática para quem procura suporte ajustável e quer continuar se movimentando com mais confiança.</p>
          </div>
          <div className="solution-images"><img className="solution-main" src={product.url} alt="Detalhe real das tiras ajustáveis da MOVEX PRO" loading="lazy" /><img className="solution-pair" src={pair.url} alt="As duas joelheiras que formam o par MOVEX PRO" loading="lazy" /></div>
        </div>
      </section>

      <section className="content-section routine-section" aria-labelledby="routine-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><h2 id="routine-title">Do trabalho à caminhada, ajuste ao seu ritmo.</h2><p>Use nas situações em que busca suporte e sensação de firmeza: ao ficar em pé, caminhar, subir escadas ou praticar atividades físicas.</p></div>
          <figure className="editorial-image routine-image"><img src={activity.url} alt="Pessoa adulta utilizando o par MOVEX PRO em atividade ao ar livre" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section protected-section" aria-labelledby="protected-title">
        <div className="page-width">
          <div className="section-copy protected-heading"><h2 id="protected-title">Condições claras para comprar.</h2></div>
          <ul className="protected-list">
            <li><Zap aria-hidden="true" /><div><strong>Pix ou cartão</strong><p>Pix com aprovação imediata ou cartão de crédito em até {movexProduct.cardInstallments}x, com juros e condições no checkout.</p></div></li>
            <li><ShieldCheck aria-hidden="true" /><div><strong>Devolução em até {movexProduct.returnWindowDays} dias</strong><p>O prazo começa após o recebimento e segue a política de troca e devolução da loja.</p></div></li>
            <li><Truck aria-hidden="true" /><div><strong>Frete grátis para todo o Brasil</strong><p>O frete é gratuito para entregas em todo o território nacional.</p></div></li>
          </ul>
        </div>
      </section>

      <section className="content-section final-offer-section" aria-labelledby="final-offer-title">
        <div className="page-width editorial-grid">
          <div className="section-copy">
            
            <h2 id="final-offer-title">Mais suporte para acompanhar o seu ritmo.</h2>
            <p>Leve o par de joelheiras MOVEX PRO e ajuste a compressão para buscar sensação de firmeza nas suas atividades.</p>
            <div className="final-offer-facts"><strong>MOVEX PRO.</strong><span>1 par — 2 unidades.</span><span>{movexProduct.size}.</span><span>{movexProduct.color}.</span></div>
          </div>
          <figure className="editorial-image pair-image"><img src={pair.url} alt="Par real MOVEX PRO com as duas unidades lado a lado" loading="lazy" /></figure>
          <div className="final-offer-purchase"><div className="price">{formatPrice(movexProduct.priceInCents)}</div><PurchaseButton /></div>
        </div>
      </section>

      <ProductFaq />

    </main>
    <ProductFooter />
    </>
  );
}

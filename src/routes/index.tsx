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
            <h1 id="hero-title">Mais firmeza para o seu joelho. <span>Todos os dias.</span></h1>
            <p className="hero-subtitle">Compressão ajustável para caminhar, subir escadas, ficar em pé no trabalho e treinar com mais suporte.</p>
          </div>
          <ProductGallery />
          <div className="hero-offer">
            <div className="product-facts"><span>1 par (2 unidades).</span><span>{movexProduct.size}.</span><span>{movexProduct.color}.</span></div>
            <div className="price">{formatPrice(movexProduct.priceInCents)}<span className="price-suffix"> pelo par (2 unidades)</span></div>
            <p className="scarcity-note">Garanta o seu enquanto esta condição de compra estiver disponível.</p>
            <PurchaseButton />
            <ul className="trust-strip" aria-label="Condições de compra">
              {trustItems.map(({ icon: Icon, text }) => <li key={text}><Icon aria-hidden="true" /><span>{text}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section problem-section" aria-labelledby="problem-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">01 / SEU DIA A DIA</span><h2 id="problem-title">Seu joelho acompanha o seu dia. Dê a ele mais suporte.</h2><p>Ao caminhar, subir escadas, ficar em pé no trabalho ou treinar, a compressão ajustável pode oferecer sensação de firmeza para acompanhar a sua rotina.</p></div>
          <figure className="editorial-image"><img src={product.url} alt="Demonstração real da preparação e do ajuste da MOVEX PRO no joelho" loading="lazy" /></figure>
          <figure className="supplemental-product-image"><img src={supportInUse.url} alt="Imagem ilustrativa do uso de joelheiras pretas e verdes durante exercício, ao lado de uma representação do joelho" width={1254} height={1254} loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section solution-section" aria-labelledby="solution-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">02 / MOVEX PRO</span><h2 id="solution-title">Um par. <span>Suporte ajustável.</span></h2><p>São duas joelheiras, uma para cada joelho, com compressão ajustável e duas tiras com velcro em cada unidade para regular o encaixe.</p></div>
          <div className="solution-images"><img className="solution-main" src={product.url} alt="Produto real MOVEX PRO com as tiras ajustáveis em destaque" loading="lazy" /><img className="solution-pair" src={pair.url} alt="As duas joelheiras MOVEX PRO, com detalhes do fechamento e das tiras" loading="lazy" /></div>
        </div>
      </section>

      <section className="content-section adjustment-section" aria-labelledby="adjustment-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">03 / AJUSTE</span><h2 id="adjustment-title">Ajuste a compressão ao seu conforto.</h2><p>Posicione a joelheira, envolva as duas tiras e prenda o velcro. Regule o encaixe aos poucos, buscando firmeza sem apertar em excesso.</p><p className="medical-note">A MOVEX PRO não substitui avaliação ou orientação médica. Em caso de desconforto persistente, procure um profissional de saúde.</p></div>
          <figure className="editorial-image"><img src={product.url} alt="Foto real demonstrando o ajuste das duas tiras com velcro da MOVEX PRO" loading="lazy" /></figure>
          <figure className="supplemental-product-image"><img src={adjustmentDetails.url} alt="Imagem do ajuste da tira de uma joelheira preta e verde, com detalhes do tecido e do fechamento" width={420} height={420} loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section routine-section" aria-labelledby="routine-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">04 / SUA ROTINA</span><h2 id="routine-title">Do trabalho à caminhada, ajuste ao seu ritmo.</h2><p>Use nas situações em que busca suporte e sensação de firmeza: ao ficar em pé, caminhar, subir escadas ou praticar atividades físicas.</p></div>
          <figure className="editorial-image routine-image"><img src={activity.url} alt="Pessoa adulta utilizando o par MOVEX PRO em atividade ao ar livre" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section details-section" aria-labelledby="details-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">05 / SEU PAR MOVEX PRO</span><h2 id="details-title">Confira o que você vai receber.</h2>
            <ul className="details-list">{["2 joelheiras, uma para cada joelho.", "Tamanho único ajustável.", "Cor preta com verde.", "Duas tiras ajustáveis com velcro por joelheira."].map((detail) => <li key={detail}><Check aria-hidden="true" />{detail}</li>)}</ul>
            <p className="offer-label">Preço do par: <strong>{formatPrice(movexProduct.priceInCents)}.</strong></p>
          </div>
          <figure className="editorial-image pair-image"><img src={pair.url} alt="Foto real das duas unidades MOVEX PRO lado a lado, formando um par" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section protected-section" aria-labelledby="protected-title">
        <div className="page-width">
          <div className="section-copy protected-heading"><span className="section-index" aria-hidden="true">06 / COMPRA PROTEGIDA</span><h2 id="protected-title">Condições claras para comprar.</h2></div>
          <ul className="protected-list">
            <li><Zap aria-hidden="true" /><div><strong>Pix ou cartão</strong><p>Pix com aprovação imediata ou cartão de crédito em até {movexProduct.cardInstallments}x, com juros e condições no checkout.</p></div></li>
            <li><ShieldCheck aria-hidden="true" /><div><strong>Devolução em até {movexProduct.returnWindowDays} dias</strong><p>O prazo começa após o recebimento e segue a política de troca e devolução da loja.</p></div></li>
            <li><Truck aria-hidden="true" /><div><strong>Entrega pelo seu CEP</strong><p>{movexProduct.deliveryInfo}.</p></div></li>
          </ul>
        </div>
      </section>

      <section className="content-section final-offer-section" aria-labelledby="final-offer-title">
        <div className="page-width editorial-grid">
          <div className="section-copy">
            <span className="section-index" aria-hidden="true">07 / MOVEX PRO</span>
            <h2 id="final-offer-title">Mais suporte para acompanhar o seu ritmo.</h2>
            <p>Leve o par de joelheiras MOVEX PRO e ajuste a compressão para buscar sensação de firmeza nas suas atividades.</p>
            <div className="final-offer-facts"><strong>MOVEX PRO.</strong><span>1 par — 2 unidades.</span><span>{movexProduct.size}.</span><span>{movexProduct.color}.</span></div>
          </div>
          <figure className="editorial-image pair-image"><img src={pair.url} alt="Par real MOVEX PRO com as duas unidades lado a lado" loading="lazy" /></figure>
          <div className="final-offer-purchase"><div className="price">{formatPrice(movexProduct.priceInCents)}</div><PurchaseButton /></div>
        </div>
      </section>

      <ProductFaq />

      <section className="content-section closing-section" aria-labelledby="closing-title">
        <div className="page-width editorial-grid">
          <div className="section-copy">
            <span className="section-index" aria-hidden="true">09 / MOVEX PRO</span>
            <h2 id="closing-title">Ajuste o suporte ao seu dia.</h2>
            <p>Conheça o par MOVEX PRO com duas unidades, compressão ajustável e tiras com velcro.</p>
          </div>
          <figure className="editorial-image pair-image"><img src={pair.url} alt="Foto real do par de joelheiras de compressão ajustável MOVEX PRO" loading="lazy" /></figure>
          <div className="final-offer-purchase"><div className="price">{formatPrice(movexProduct.priceInCents)}</div><PurchaseButton /></div>
        </div>
      </section>
    </main>
    <ProductFooter />
    </>
  );
}

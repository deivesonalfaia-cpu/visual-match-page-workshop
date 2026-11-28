import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, MoveUpRight } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { Button } from "@/components/ui/button";
import { formatPrice, movexProduct } from "@/lib/movex-product";
import product from "@/assets/movex-produto.jpg.asset.json";
import pair from "@/assets/movex-par.jpg.asset.json";
import activity from "@/assets/movex-em-atividade.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "MOVEX PRO | Joelheira Esportiva de Compressão Ajustável" },
    { name: "description", content: "Conheça a MOVEX PRO: par de joelheiras esportivas com compressão ajustável, tamanho único, preto e verde. 2 unidades por R$ 89,90." },
    { property: "og:title", content: "MOVEX PRO — Seu ritmo merece mais suporte." },
    { property: "og:description", content: "Compressão ajustável e suporte para acompanhar suas atividades. Conheça o par MOVEX PRO por R$ 89,90." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function PurchaseButton() {
  return <Button className="purchase-button" disabled title="Checkout aguardando configuração na parte 3" aria-label="QUERO MINHA MOVEX PRO — checkout ainda não disponível">QUERO MINHA MOVEX PRO <ArrowUpRight /></Button>;
}

function Index() {
  return (
    <main>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="page-width hero-grid">
          <div className="hero-intro">
            <div className="wordmark">MOVEX<span>PRO</span><MoveUpRight aria-hidden="true" /></div>
            <h1 id="hero-title">Seu ritmo merece <span>mais suporte.</span></h1>
            <p className="hero-subtitle">Conheça a MOVEX PRO: compressão ajustável e suporte para acompanhar suas atividades.</p>
          </div>
          <ProductGallery />
          <div className="hero-offer">
            <h2 className="product-name">{movexProduct.name}</h2>
            <div className="product-facts"><span>1 par (2 unidades).</span><span>{movexProduct.size}.</span><span>{movexProduct.color}.</span></div>
            <div className="price">{formatPrice(movexProduct.priceInCents)}</div>
            <PurchaseButton />
          </div>
        </div>
      </section>

      <section className="content-section problem-section" aria-labelledby="problem-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">01 / SEU RITMO</span><h2 id="problem-title">Você quer acompanhar o seu ritmo. Mas e o suporte para os seus joelhos?</h2><p>Durante atividades físicas, cada movimento faz parte do seu ritmo. Ter um acessório ajustável pode fazer diferença na forma como você se prepara para treinar.</p></div>
          <figure className="editorial-image"><img src={product.url} alt="Demonstração real da preparação e do ajuste da MOVEX PRO no joelho" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section solution-section" aria-labelledby="solution-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">02 / MOVEX PRO</span><h2 id="solution-title">Conheça a <span>MOVEX PRO.</span></h2><p>Um par de joelheiras esportivas com compressão ajustável e tiras para regular o encaixe. Uma opção prática para acompanhar sua rotina de atividades.</p></div>
          <div className="solution-images"><img className="solution-main" src={product.url} alt="Produto real MOVEX PRO com as tiras ajustáveis em destaque" loading="lazy" /><img className="solution-pair" src={pair.url} alt="As duas joelheiras MOVEX PRO, com detalhes do fechamento e das tiras" loading="lazy" /></div>
        </div>
      </section>

      <section className="content-section adjustment-section" aria-labelledby="adjustment-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">03 / AJUSTE</span><h2 id="adjustment-title">Você ajusta conforme o encaixe desejado.</h2><p>As tiras ajustáveis permitem regular o encaixe da joelheira. Veja os detalhes do sistema de fechamento e conheça melhor o produto.</p></div>
          <figure className="editorial-image"><img src={product.url} alt="Foto enviada com demonstração do ajuste e visão aproximada das tiras da MOVEX PRO" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section routine-section" aria-labelledby="routine-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">04 / SUA ROTINA</span><h2 id="routine-title">Um acessório para acompanhar suas atividades.</h2><p>Na academia, em uma caminhada ou na prática esportiva, conheça uma alternativa de suporte ajustável para sua rotina.</p></div>
          <figure className="editorial-image routine-image"><img src={activity.url} alt="Pessoa adulta utilizando o par MOVEX PRO em atividade ao ar livre" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section details-section" aria-labelledby="details-title">
        <div className="page-width editorial-grid">
          <div className="section-copy"><span className="section-index" aria-hidden="true">05 / SEU PAR MOVEX PRO</span><h2 id="details-title">Confira o que você vai receber.</h2>
            <ul className="details-list">{["2 joelheiras, formando 1 par.", "Tamanho único.", "Cor preta e verde.", "Sistema de tiras ajustáveis."].map((detail) => <li key={detail}><Check aria-hidden="true" />{detail}</li>)}</ul>
            <p className="offer-label">Preço do par: <strong>{formatPrice(movexProduct.priceInCents)}.</strong></p>
          </div>
          <figure className="editorial-image pair-image"><img src={pair.url} alt="Foto real das duas unidades MOVEX PRO lado a lado, formando um par" loading="lazy" /></figure>
        </div>
      </section>
    </main>
  );
}

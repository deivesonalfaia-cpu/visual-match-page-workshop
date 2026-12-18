import { config, formatBRL, PRECO_RISCADO_PAR, ECONOMIA_PAR_PERCENTUAL, PRECO_POR_JOELHEIRA, withTrackingParams } from "@/config";
import { ShieldCheck } from "lucide-react";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents } from "@/lib/analytics";
import pairPhoto from "@/assets/movex-par.jpg.asset.json";
import singlePhoto from "@/assets/movex-produto.jpg.asset.json";

function CheckoutLink({ url, value, label }: {url:string;value:number;label:string}) {
 return <><p className="kit-return"><ShieldCheck aria-hidden="true"/> Devolução em até 7 dias após o recebimento</p><a className="purchase-button kit-button" href={withTrackingParams(url)} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:label,value:value/100,currency:"BRL",num_items:label.includes("PAR")?2:1});}}>{label}</a></>;
}
export function KitOffers() {
 return <div className="kit-grid two-offers-grid">
  <article className="kit-card kit-card-best pair-offer-card">
   <span className="best-label">⭐ MELHOR OFERTA • PAR COM 2 UNIDADES</span>
   <img className="kit-product-photo" src={pairPhoto.url} alt="Par MOVEX PRO com duas joelheiras preto e verde" width={900} height={900} loading="lazy"/>
   <h3>1 par (2 joelheiras)</h3>
   <del>{formatBRL(PRECO_RISCADO_PAR)}</del>
   <strong className="kit-price">{formatBRL(config.PRECO_PAR)}</strong>
   <span className="saving">Economia de {ECONOMIA_PAR_PERCENTUAL}%</span>
   <p className="per-unit-price">Equivale a {formatBRL(PRECO_POR_JOELHEIRA)} por joelheira</p>
   <p className="installments">ou até {config.product.PARCELAS}x no cartão, com juros e condições no checkout</p>
   <ul><li>✓ Frete grátis para todo o Brasil</li><li>✓ Pix com aprovação imediata</li><li>✓ Cartão em até {config.product.PARCELAS}x</li><li>✓ Devolução em até 7 dias</li></ul>
   <CheckoutLink url={config.LINK_CHECKOUT_PAR} value={config.PRECO_PAR} label="COMPRAR O PAR"/>
  </article>
  <article className="kit-card unit-offer-card">
   <span className="unit-label">Pra testar</span>
   <img className="kit-product-photo" src={singlePhoto.url} alt="Uma joelheira MOVEX PRO preto e verde" width={900} height={900} loading="lazy"/>
   <h3>1 joelheira</h3>
   {config.PRECO_RISCADO_UNIDADE.trim()!==""&&<del>{config.PRECO_RISCADO_UNIDADE}</del>}
   <strong className="kit-price">{formatBRL(config.PRECO_UNIDADE)}</strong>
   <p className="installments">ou até {config.product.PARCELAS}x no cartão, com juros e condições no checkout</p>
   <ul><li>✓ Frete grátis para todo o Brasil</li><li>✓ Pix com aprovação imediata</li><li>✓ Cartão em até {config.product.PARCELAS}x</li><li>✓ Devolução em até 7 dias</li></ul>
   <CheckoutLink url={config.LINK_CHECKOUT_UNIDADE} value={config.PRECO_UNIDADE} label="COMPRAR 1 UNIDADE"/>
  </article>
 </div>;
}

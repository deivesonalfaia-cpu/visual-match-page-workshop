import { config, formatBRL, withTrackingParams } from "@/config";
import { ShieldCheck } from "lucide-react";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents } from "@/lib/analytics";
import pairPhoto from "@/assets/movex-par.jpg.asset.json";

function CheckoutLink({ url, label }: {url:string;label:string}) {
 return <><p className="kit-return"><ShieldCheck aria-hidden="true"/> Devolução em até 7 dias após o recebimento</p><a className="purchase-button kit-button" href={withTrackingParams(url)} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:label,value:89.90,currency:"BRL",num_items:2});}}>{label}</a></>;
}
export function KitOffers() {
 return <div className="kit-grid one-offer-grid">
  <article className="kit-card kit-card-best pair-offer-card">
   <span className="best-label offer-promo-label">COMPRE 1 E LEVE 2</span>
   <img className="kit-product-photo" src={pairPhoto.url} alt="Par MOVEX PRO com duas joelheiras preto e verde" width={900} height={900} loading="lazy"/>
   <h3>Compre 1 par e leve 2 joelheiras: uma para cada joelho</h3>
   <div className="installment-highlight" style={{color:"var(--movex-primary)",textAlign:"center",margin:"8px 0"}}>
    <span style={{fontSize:"1.5rem",fontWeight:700}}>{config.product.PARCELAS}x de </span><strong style={{fontSize:"3rem",fontWeight:950,lineHeight:1.1}}>{formatBRL(config.PARCELA_PAR)}</strong>
   </div>
   <p className="pix-price" style={{fontSize:"0.95rem",opacity:0.85,textAlign:"center",margin:"0 0 8px"}}>ou {formatBRL(config.PRECO_PAR)} à vista no Pix</p>
   <p className="installments" style={{fontSize:"0.95rem",opacity:0.85,fontWeight:400}}>Parcelamento no cartão com juros. Condições finais no checkout.</p>
   <ul><li>✓ Frete grátis para todo o Brasil</li><li>✓ Pix com aprovação imediata</li><li>✓ Cartão em até {config.product.PARCELAS}x</li><li>✓ Devolução em até 7 dias</li></ul>
   <CheckoutLink url={config.LINK_CHECKOUT_PAR} label="COMPRAR O PAR"/>
  </article>
 </div>;
}

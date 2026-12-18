import { config, formatBRL, installmentValue, savingsPercent, withTrackingParams } from "@/config";
import { ShieldCheck } from "lucide-react";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents } from "@/lib/analytics";
const kits = [
 {id:"onePair",title:"1 par",units:"2 unidades",price:config.prices.onePair,reference:config.prices.crossedOnePair,checkout:config.checkout.onePair},
 {id:"twoPairs",title:"2 pares",units:"4 unidades",price:config.prices.twoPairs,reference:config.prices.crossedTwoPairs,checkout:config.checkout.twoPairs,best:true},
 {id:"threePairs",title:"3 pares",units:"6 unidades",price:config.prices.threePairs,reference:config.prices.crossedThreePairs,checkout:config.checkout.threePairs},
] as const;
export function KitOffers() {
 return <div className="kit-grid">{kits.map(k=><article key={k.id} className={`kit-card ${"best" in k && k.best ? "kit-card-best":""}`}>{ "best" in k && k.best && <span className="best-label">⭐ MAIS VENDIDO</span>}<h3>{k.title}</h3><p>{k.units}</p>{k.reference>k.price&&<del>{formatBRL(k.reference)}</del>}<strong className="kit-price">{formatBRL(k.price)}</strong>{k.reference>k.price&&<span className="saving">Economia de {savingsPercent(k.reference,k.price)}%</span>}<p className="installments">{config.product.installments}x de {installmentValue(k.price)}</p><ul><li>✓ Frete grátis para todo o Brasil</li><li>✓ Pix com aprovação imediata</li><li>✓ Cartão em até {config.product.installments}x</li><li>✓ Devolução em até {config.product.returnDays} dias</li>{config.bonus.BONUS_ATIVO&&<li>✓ Bônus grátis (abaixo)</li>}</ul><p className="kit-return">Devolução em até 7 dias</p><a className="purchase-button kit-button" href={withTrackingParams(k.checkout)} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:"MOVEX PRO "+k.title,value:k.price/100,currency:"BRL",num_items:k.id==="onePair"?1:k.id==="twoPairs"?2:3});}}>COMPRAR ESTE KIT</a></article>)}</div>;
}
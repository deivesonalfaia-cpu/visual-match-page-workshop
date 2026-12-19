import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config, formatBRL, withTrackingParams } from "@/config";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents } from "@/lib/analytics";
type Props = { compact?: boolean; showUnitLink?: boolean; scrollToOffers?: boolean };
export function PurchaseButton({ compact = false, showUnitLink = false, scrollToOffers = false }: Props) {
 const url = withTrackingParams(config.LINK_CHECKOUT_PAR);
 return <div className={compact ? "purchase-wrap compact" : "purchase-wrap"}>
  <p className="purchase-return">Devolução em até 7 dias após o recebimento</p>
  <Button asChild className={compact ? "purchase-button mobile-purchase-button" : "purchase-button"}>
   <a href={scrollToOffers ? "#ofertas" : url} onClick={scrollToOffers ? undefined : ()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:"MOVEX PRO par",value:config.PRECO_PAR/100,currency:"BRL",num_items:2});}}>{scrollToOffers ? "ESCOLHER" : `COMPRAR O PAR — ${formatBRL(config.PRECO_PAR)}`} <ArrowUpRight aria-hidden="true"/></a>
  </Button>
  {showUnitLink && <a className="unit-checkout-link" href={withTrackingParams(config.LINK_CHECKOUT_UNIDADE)} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:"MOVEX PRO unidade",value:config.PRECO_UNIDADE/100,currency:"BRL",num_items:1});}}>Prefere testar com 1 unidade? {formatBRL(config.PRECO_UNIDADE)}</a>}
 </div>;
}

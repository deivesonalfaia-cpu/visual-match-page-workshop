import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config, withTrackingParams } from "@/config";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents } from "@/lib/analytics";
type Props = { compact?: boolean; scrollToOffers?: boolean; label?: string };
export function PurchaseButton({ compact = false, scrollToOffers = false, label = "ESCOLHER" }: Props) {
 const url = withTrackingParams(config.LINK_CHECKOUT_PAR);
 return <div className={compact ? "purchase-wrap compact" : "purchase-wrap"}>
  <p className="purchase-return">Devolução em até 7 dias após o recebimento</p>
  <Button asChild className={compact ? "purchase-button mobile-purchase-button" : "purchase-button"}>
   <a href={scrollToOffers ? "#ofertas" : url} onClick={scrollToOffers ? undefined : ()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:"MOVEX PRO par",value:config.PRECO_PAR/100,currency:"BRL",num_items:2});}}>{label} <ArrowUpRight aria-hidden="true"/></a>
  </Button>
 </div>;
}

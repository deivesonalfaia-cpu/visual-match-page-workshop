import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config, formatBRL, withTrackingParams } from "@/config";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { getInitiateCheckoutParameters, metaEvents } from "@/lib/analytics";
type Props = { compact?: boolean };
export function PurchaseButton({ compact = false }: Props) {
 const url = withTrackingParams(config.checkout.onePair);
 return <div className={compact ? "purchase-wrap compact" : "purchase-wrap"}><p className="purchase-return">Devolução em até {config.product.returnDays} dias</p><Button asChild className={compact ? "purchase-button mobile-purchase-button" : "purchase-button"}><a href={url} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,getInitiateCheckoutParameters())}}>COMPRAR AGORA <span>{formatBRL(config.prices.onePair)} o par</span><ArrowUpRight aria-hidden="true"/></a></Button></div>;
}
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { movexProduct, resolveCheckoutUrl } from "@/lib/movex-product";
import { getInitiateCheckoutParameters, metaEvents } from "@/lib/analytics";
import { trackMetaEvent } from "@/lib/meta-pixel";

export function PurchaseButton() {
  const checkoutUrl = resolveCheckoutUrl(movexProduct.checkoutUrl);
  if (checkoutUrl) {
    return (
      <Button asChild className="purchase-button">
        <a
          href={checkoutUrl}
          onClick={() => {
            // Mede a ida ao checkout, nunca uma compra ou pagamento concluído.
            void trackMetaEvent(
              metaEvents.initiateCheckout,
              getInitiateCheckoutParameters(),
            );
          }}
        >
          QUERO MINHA MOVEX PRO <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    );
  }
  return <Button className="purchase-button" disabled title="Aguardando a URL real do checkout" aria-label="QUERO MINHA MOVEX PRO — checkout ainda não disponível">QUERO MINHA MOVEX PRO <ArrowUpRight aria-hidden="true" /></Button>;
}

import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, movexProduct, resolveCheckoutUrl } from "@/lib/movex-product";
import { getInitiateCheckoutParameters, metaEvents } from "@/lib/analytics";
import { trackMetaEvent } from "@/lib/meta-pixel";

type PurchaseButtonProps = {
  compact?: boolean;
};

export function PurchaseButton({ compact = false }: PurchaseButtonProps) {
  const checkoutUrl = resolveCheckoutUrl(movexProduct.checkoutUrl);
  const label = compact ? `QUERO MEU PAR — ${formatPrice(movexProduct.priceInCents)}` : "QUERO O PAR COM 2 UNIDADES";
  const className = compact ? "purchase-button mobile-purchase-button" : "purchase-button";
  if (checkoutUrl) {
    return (
      <Button asChild className={className}>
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
          {label} <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    );
  }
  return <Button className={className} disabled title="Aguardando a URL real do checkout" aria-label={`${label} — checkout ainda não disponível`}>{label} <ArrowUpRight aria-hidden="true" /></Button>;
}

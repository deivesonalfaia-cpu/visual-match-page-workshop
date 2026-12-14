import { movexProduct, movexStore } from "@/lib/movex-product";

export function ProductFooter() {
  return (
    <footer className="product-footer">
      <div className="page-width footer-grid">
        <div className="footer-identity">
          <div className="wordmark">MOVEX<span>PRO</span></div>
          <p>Par de joelheiras de compressão ajustável, com 2 unidades.</p>
          <a className="footer-contact" href={movexStore.whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Falar com a ${movexStore.name} pelo WhatsApp ${movexStore.whatsappDisplay}`}>WhatsApp: {movexStore.whatsappDisplay}</a>
          <p>© 2026 {movexStore.name}</p>
        </div>
        <div className="footer-policies" aria-label="Condições da oferta">
          <p><strong>Troca e devolução</strong>Devolução em até {movexProduct.returnWindowDays} dias após o recebimento, conforme a política da loja.</p>
          <p><strong>Entrega</strong>{movexProduct.deliveryInfo}.</p>
        </div>
      </div>
    </footer>
  );
}

import { Button } from "@/components/ui/button";

export function ProductFooter() {
  return (
    <footer className="product-footer">
      <div className="page-width footer-grid">
        <div className="footer-identity">
          <div className="wordmark">MOVEX<span>PRO</span></div>
          <p>Loja ou responsável: a confirmar.</p>
          <p>Atendimento: a confirmar.</p>
        </div>
        <div className="footer-policies" aria-label="Informações legais">
          {["Política de privacidade", "Política de troca e devolução", "Termos de uso"].map((label) => (
            <Button key={label} variant="link" disabled className="footer-policy" title="Aguardando o texto oficial da loja" aria-label={`${label} — aguardando confirmação`}>{label}<span>A confirmar</span></Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
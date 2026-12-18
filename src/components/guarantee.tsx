import { ShieldCheck } from "lucide-react";
import { config } from "@/config";
export function Guarantee() { return <div className="guarantee-box"><ShieldCheck aria-hidden="true"/><div><h2>{config.copy.guaranteeTitle}</h2><p>Receba, teste e, se não gostar, peça a devolução em até {config.product.returnDays} dias após o recebimento, conforme a política da loja.</p></div></div>; }
import { Activity, SlidersHorizontal, ShieldCheck, Footprints, PackageCheck } from "lucide-react";
const items = [
  { icon: SlidersHorizontal, title: "Compressão ajustável", text: "Regule o encaixe com as tiras e encontre uma sensação de firmeza confortável." },
  { icon: ShieldCheck, title: "2 tiras de velcro por joelheira", text: "Ajuste firme, regulado aos poucos e sem apertar em excesso." },
  { icon: PackageCheck, title: "Um par completo", text: "Duas unidades: uma joelheira para cada joelho." },
  { icon: SlidersHorizontal, title: "Tamanho único ajustável", text: "As tiras de velcro ajudam a adaptar o encaixe." },
  { icon: Footprints, title: "Para o dia a dia", text: "Suporte para caminhar, subir escadas, ficar em pé e treinar." },
];
export function BenefitCards() {
  return <div className="benefit-grid">{items.map(({icon: Icon,title,text})=><article className="benefit-card" key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div>;
}
import { config } from "@/config";
import { Gift } from "lucide-react";
export function BonusCards() {
 if (!config.bonus.BONUS_ATIVO) return null;
 return <div className="bonus-grid"><article className="bonus-card"><Gift/><h3>E-book: {config.bonus.ebookTitle}</h3><p><del>de R$ 49</del> <strong>por R$ 0</strong></p></article><article className="bonus-card"><Gift/><h3>Mini-treino em vídeo: {config.bonus.videoTitle}</h3><p><del>de R$ 97</del> <strong>por R$ 0</strong></p></article></div>;
}
import { config } from "@/config";
import { Gift } from "lucide-react";
export function BonusCards() {
 if (!config.BONUS_ATIVO) return null;
 return <div className="bonus-grid"><article className="bonus-card"><Gift/><h3>E-book: {config.BONUS.ebookTitle}</h3><p><strong>{config.BONUS.ebookValue}</strong></p></article><article className="bonus-card"><Gift/><h3>Mini-treino em vídeo: {config.BONUS.videoTitle}</h3><p><strong>{config.BONUS.videoValue}</strong></p></article></div>;
}

import { useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import product from "@/assets/movex-produto.jpg.asset.json";
import pair from "@/assets/movex-par.jpg.asset.json";
import activity from "@/assets/movex-em-atividade.webp.asset.json";
import demonstration from "@/assets/movex-demonstracao.mp4.asset.json";
import videoPoster from "@/assets/movex-demonstracao-capa.jpg.asset.json";

const photos = [
  { url: product.url, alt: "MOVEX PRO em destaque e demonstração real do ajuste das tiras" },
  { url: pair.url, alt: "Par completo de joelheiras MOVEX PRO em uso" },
  { url: activity.url, alt: "Joelheiras MOVEX PRO em atividade ao ar livre" },
];

export function ProductGallery() {
  const [selected, setSelected] = useState(0);
  const photo = photos[selected - 1];
  const total = photos.length + 1;

  return (
    <div className="product-gallery">
      <div className="gallery-stage">
        {selected === 0 ? (
          <video
            className="gallery-video"
            src={demonstration.url}
            poster={videoPoster.url}
            width={478}
            height={850}
            controls
            playsInline
            preload="none"
            aria-label="Vídeo de demonstração da joelheira MOVEX PRO"
          />
        ) : photo ? (
          <img src={photo.url} alt={photo.alt} className="gallery-photo" />
        ) : null}
        <div className="gallery-controls">
          <Button variant="outline" size="icon" aria-label="Anterior na galeria" title="Anterior na galeria" onClick={() => setSelected((selected + total - 1) % total)}><ArrowLeft /></Button>
          <span className="gallery-count" aria-live="polite">0{selected + 1} <span>/ 04</span></span>
          <Button variant="outline" size="icon" aria-label="Próximo na galeria" title="Próximo na galeria" onClick={() => setSelected((selected + 1) % total)}><ArrowRight /></Button>
        </div>
      </div>
      <div className="gallery-thumbnails" aria-label="Vídeo e fotos do produto">
        <Button variant="outline" aria-label="Ver vídeo" aria-pressed={selected === 0} className="gallery-thumbnail gallery-video-thumbnail" onClick={() => setSelected(0)}>
          <img src={videoPoster.url} alt="" />
          <Play aria-hidden="true" />
        </Button>
        {photos.map((item, index) => (
          <Button key={item.url} variant="outline" aria-label={`Ver foto ${index + 1}`} aria-pressed={selected === index + 1} className="gallery-thumbnail" onClick={() => setSelected(index + 1)}>
            <img src={item.url} alt="" />
          </Button>
        ))}
      </div>
    </div>
  );
}
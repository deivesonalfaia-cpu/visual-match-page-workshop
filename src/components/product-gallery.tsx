import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import product from "@/assets/movex-produto.jpg.asset.json";
import pair from "@/assets/movex-par.jpg.asset.json";
import activity from "@/assets/movex-em-atividade.webp.asset.json";

const photos = [
  { url: product.url, alt: "MOVEX PRO em destaque e demonstração real do ajuste das tiras" },
  { url: pair.url, alt: "Par completo de joelheiras MOVEX PRO em uso" },
  { url: activity.url, alt: "Joelheiras MOVEX PRO em atividade ao ar livre" },
];

export function ProductGallery() {
  const [selected, setSelected] = useState(0);
  const photo = photos[selected] ?? photos[0];
  if (!photo) return null;

  return (
    <div className="product-gallery">
      <div className="gallery-stage">
        <img src={photo.url} alt={photo.alt} className="gallery-photo" fetchPriority="high" />
        <div className="gallery-controls">
          <Button variant="outline" size="icon" aria-label="Foto anterior" title="Foto anterior" onClick={() => setSelected((selected + photos.length - 1) % photos.length)}><ArrowLeft /></Button>
          <span className="gallery-count" aria-live="polite">0{selected + 1} <span>/ 03</span></span>
          <Button variant="outline" size="icon" aria-label="Próxima foto" title="Próxima foto" onClick={() => setSelected((selected + 1) % photos.length)}><ArrowRight /></Button>
        </div>
      </div>
      <div className="gallery-thumbnails" aria-label="Fotos do produto">
        {photos.map((item, index) => (
          <Button key={item.url} variant="outline" aria-label={`Ver foto ${index + 1}`} aria-pressed={selected === index} className="gallery-thumbnail" onClick={() => setSelected(index)}>
            <img src={item.url} alt="" />
          </Button>
        ))}
      </div>
    </div>
  );
}
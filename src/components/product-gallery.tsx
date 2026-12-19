import { useEffect, useRef } from "react";
import demonstration from "@/assets/movex-demonstracao.mp4.asset.json";
import videoPoster from "@/assets/movex-demonstracao-capa.jpg.asset.json";

export function ProductGallery() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Prioriza a primeira renderização e o pôster; inicia o vídeo logo depois.
    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      video.src = demonstration.url;
      video.load();
      void video.play().catch(() => {
        // Alguns navegadores podem bloquear autoplay; os controles continuam ocultos.
      });
    }, 800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="product-gallery">
      <div className="gallery-stage">
        <video
          ref={videoRef}
          className="gallery-video"
          poster={videoPoster.url}
          width={478}
          height={850}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label="Vídeo de demonstração da joelheira MOVEX PRO"
        />
      </div>
    </div>
  );
}

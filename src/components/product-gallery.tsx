import demonstration from "@/assets/movex-demonstracao.mp4.asset.json";
import videoPoster from "@/assets/movex-demonstracao-capa.jpg.asset.json";

export function ProductGallery() {
  return (
    <div className="product-gallery">
      <div className="gallery-stage">
        <video
          className="gallery-video"
          src={demonstration.url}
          poster={videoPoster.url}
          width={478}
          height={850}
          autoPlay
          muted
          loop
          playsInline
          controls\n          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-label="Vídeo de demonstração da joelheira MOVEX PRO"
        />
      </div>
    </div>
  );
}
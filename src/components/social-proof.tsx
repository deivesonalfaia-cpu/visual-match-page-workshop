import { config } from "@/config";
import { PlayCircle } from "lucide-react";
export function SocialProof() {
 if (!config.socialVideos.length) return null;
 return <div className="social-video-grid">{config.socialVideos.slice(0,6).map((v,i)=><article className="social-video-card" key={v.url||i}>{v.url?<video src={v.url} poster={v.poster} controls preload="metadata" playsInline aria-label={v.title||`Vídeo do cliente ${i+1}`}/>:<div className="video-placeholder"><PlayCircle/><span>{v.title||`Vídeo do cliente ${i+1}`}</span></div>}<strong>{v.name||`Cliente ${i+1}`}</strong><small>{v.city||"Cidade a preencher"}</small></article>)}</div>;
}
export function Testimonials() {
 if (!config.testimonials.length) return null;
 return <div className="testimonial-grid">{config.testimonials.slice(0,6).map((t,i)=><article className="testimonial-card" key={t.name||i}>{t.photo&&<img src={t.photo} alt={`Foto de ${t.name}`} loading="lazy" width="72" height="72"/>}<p>“{t.quote}”</p><strong>{t.name}</strong><small>{t.city}</small></article>)}</div>;
}
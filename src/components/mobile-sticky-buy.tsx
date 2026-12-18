import { useEffect, useState } from "react";
import { config, formatBRL, withTrackingParams } from "@/config";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents } from "@/lib/analytics";
export function MobileStickyBuy() {
 const [visible,setVisible]=useState(false);
 useEffect(()=>{const onScroll=()=>{const hero=document.querySelector(".hero-section");const threshold=hero?hero.getBoundingClientRect().bottom+window.scrollY:420;setVisible(window.scrollY>threshold);};window.addEventListener("scroll",onScroll,{passive:true});onScroll();return()=>window.removeEventListener("scroll",onScroll)},[]);
 if(!visible)return null;
 return <div className="mobile-sticky-buy"><div className="mobile-sticky-copy"><span>Par com 2 joelheiras</span><strong>{formatBRL(config.PRECO_PAR)}</strong></div><a href={withTrackingParams(config.LINK_CHECKOUT_PAR)} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,{content_name:"MOVEX PRO par",value:config.PRECO_PAR/100,currency:"BRL",num_items:2});}}>COMPRAR</a></div>;
}

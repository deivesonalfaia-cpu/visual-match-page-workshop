import { useEffect, useState } from "react";
import { config, formatBRL, withTrackingParams } from "@/config";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { metaEvents, getInitiateCheckoutParameters } from "@/lib/analytics";
export function MobileStickyBuy() {
 const [visible,setVisible]=useState(false);
 useEffect(()=>{const onScroll=()=>{const hero=document.querySelector(".hero-section");const threshold=hero?hero.getBoundingClientRect().bottom+window.scrollY:420;setVisible(window.scrollY>threshold);};window.addEventListener("scroll",onScroll,{passive:true});onScroll();return()=>window.removeEventListener("scroll",onScroll)},[]);
 if(!visible)return null;
 return <div className="mobile-sticky-buy"><div className="mobile-sticky-copy"><span>Devolução em até 7 dias</span><strong>{formatBRL(config.prices.onePair)} <small>o par</small></strong></div><a href={withTrackingParams(config.checkout.onePair)} onClick={()=>{void trackMetaEvent(metaEvents.initiateCheckout,getInitiateCheckoutParameters())}}>COMPRAR AGORA</a></div>;
}
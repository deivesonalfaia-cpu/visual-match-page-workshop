import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { onConsentChange } from "@/lib/consent";
import { getViewContentParameters, metaEvents } from "@/lib/analytics";
import { syncMetaPixelPermission, trackMetaEvent } from "@/lib/meta-pixel";
import { config } from "@/config";
export function MetaPixel() {
 const pathname=useLocation({select:l=>l.pathname});
 const [allowed,setAllowed]=useState(false);
 useEffect(()=>{if(!config.pixel.ID_PIXEL.trim()){setAllowed(false);return;}let active=true;const sync=()=>{void syncMetaPixelPermission().then(v=>{if(active)setAllowed(v)})};sync();const off=onConsentChange(sync);return()=>{active=false;off()}},[]);
 useEffect(()=>{if(!allowed||!config.pixel.ID_PIXEL.trim()||pathname!=="/")return;void trackMetaEvent(metaEvents.viewContent,getViewContentParameters())},[allowed,pathname]);
 return null;
}
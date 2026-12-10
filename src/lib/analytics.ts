// Pixel da Meta (Facebook/Instagram) confirmado pelo responsável da MOVEX PRO.
export const metaPixelId = "1164528089513763";

// O ID do pixel da Meta é sempre numérico: rejeitar outra forma evita injetar
// código arbitrário na página.
const PIXEL_ID_PATTERN = /^\d{1,20}$/;

export function metaPixelSnippet(id: string): string {
  if (!PIXEL_ID_PATTERN.test(id)) return "";
  return [
    "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');",
    `fbq('init', '${id}');`,
    "fbq('track', 'PageView');",
  ].join("\n");
}

export function metaPixelHeadScripts(id: string = metaPixelId): Array<{ children: string }> {
  const snippet = metaPixelSnippet(id);
  return snippet === "" ? [] : [{ children: snippet }];
}

export function metaPixelNoScriptHtml(id: string = metaPixelId): string {
  if (!PIXEL_ID_PATTERN.test(id)) return "";
  return `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${encodeURIComponent(id)}&ev=PageView&noscript=1" alt="" />`;
}

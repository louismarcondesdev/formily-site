import Script from "next/script";
import { analytics } from "@/config/site";

/**
 * Consent Mode v2: tudo negado por padrão. O estado salvo (formily_consent) é aplicado antes do GTM carregar.
 * A tag do GA4 vive dentro do contêiner GTM; o código só define o consentimento e carrega o contêiner.
 * Pageview de rotas (History API) fica a cargo da medição otimizada do GA4: não há page_view manual.
 */
export function ConsentScripts() {
  if (!analytics.enabled) return null;
  const denied = "{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'}";
  const granted = "{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'}";
  const code = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',Object.assign(${denied},{wait_for_update:500}));
try{if(localStorage.getItem('${analytics.consentStorageKey}')==='granted'){gtag('consent','update',${granted})}}catch(e){}
(function(w,d,s,l,i){w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${analytics.gtmId}');`;
  return <Script id="gtm-consent" strategy="afterInteractive">{code}</Script>;
}

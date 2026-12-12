/**
 * Camada de eventos abstraída. Em produção, o GTM carrega a tag do GA4 (ver ConsentScripts) e
 * os eventos saem via gtag (consentimento aplicado pelo Consent Mode). Sem GTM, nada é enviado.
 * Também dispara um CustomEvent "formily:track" para integrações futuras.
 */
export type TrackEventName =
  | "whatsapp_click_header"
  | "whatsapp_click_hero"
  | "whatsapp_click_process"
  | "whatsapp_click_care_area"
  | "whatsapp_click_final_cta"
  | "whatsapp_click_faq"
  | "whatsapp_click_contact_section"
  | "whatsapp_click_mobile_sticky"
  | "directions_click"
  | "prescription_submit_success"; // só após o servidor confirmar o envio; sem parâmetros (dado de saúde)

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (command: "event", name: string, params?: Record<string, unknown>) => void; // definida por ConsentScripts
};

export function trackEvent(name: TrackEventName, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  try {
    w.dataLayer?.push({ event: name, ...params });
    w.gtag?.("event", name, params);
    window.dispatchEvent(new CustomEvent("formily:track", { detail: { name, ...params } }));
  } catch {
    // Rastreamento nunca deve quebrar a navegação.
  }
}

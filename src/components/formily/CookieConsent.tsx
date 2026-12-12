"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { analytics } from "@/config/site";

type Choice = "granted" | "denied";
const EVENT = "formily:consent-change";

const read = (): Choice | null => {
  try {
    const v = window.localStorage.getItem(analytics.consentStorageKey);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
};

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};

/** Grava a escolha e avisa o Consent Mode (GTM/GA4). Revogar = "denied". */
export function setConsent(choice: Choice): void {
  try {
    window.localStorage.setItem(analytics.consentStorageKey, choice);
  } catch {
    // Sem armazenamento, a escolha vale só para esta página.
  }
  const state = choice === "granted" ? "granted" : "denied";
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
  window.dispatchEvent(new Event(EVENT));
}

const useChoice = () => useSyncExternalStore(subscribe, read, () => "pending" as const);

export function CookieConsent() {
  const choice = useChoice();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener("formily:consent-open", open);
    return () => window.removeEventListener("formily:consent-open", open);
  }, []);

  if (!analytics.enabled) return null;
  if (choice === "pending") return null;
  if (choice !== null && !reopened) return null;

  const decide = (c: Choice) => {
    setConsent(c);
    setReopened(false);
  };

  return (
    <aside
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-24 z-50 rounded-2xl border border-fm-line bg-white p-5 shadow-soft md:bottom-4 md:left-4 md:right-auto md:max-w-sm"
    >
      <p className="text-sm leading-relaxed text-fm-ink">
        Usamos cookies de análise e marketing para entender o uso do site e melhorar o atendimento. Você pode aceitar ou recusar.{" "}
        <Link href="/politica-de-cookies" className="font-semibold text-fm-indigo underline underline-offset-4">
          Política de Cookies
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => decide("granted")} className="btn-primary inline-flex min-h-11 items-center rounded-full px-5 font-bold animate-none!">
          Aceitar
        </button>
        <button type="button" onClick={() => decide("denied")} className="btn-secondary inline-flex min-h-11 items-center rounded-full px-5 font-bold animate-none!">
          Recusar
        </button>
      </div>
    </aside>
  );
}

/** Botão da Política de Cookies para rever ou revogar a escolha. */
export function ManageConsentButton() {
  if (!analytics.enabled) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("formily:consent-open"))}
      className="inline-flex min-h-11 items-center rounded-sm font-semibold text-fm-indigo underline underline-offset-4"
    >
      Gerenciar minhas escolhas de cookies
    </button>
  );
}

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { careAreas, fillMessage, flags, hero, whatsapp } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { PulseFitHero, PulseFitMarquee } from "@/components/ui/pulse-fit-hero";
import { HeroAreaCard } from "./HeroAreaCard";
import { WhatsAppButton } from "./WhatsAppButton";

// Só as áreas habilitadas que têm ilustração entram no carrossel.
const areasWithImage = careAreas.items.flatMap((a) => (a.enabled && "image" in a ? [a] : []));

const areaCards = (clone: boolean) =>
  areasWithImage.map((a, i) => (
    <HeroAreaCard
      key={a.label}
      eager={!clone && i < 4}
      label={a.label}
      summary={flags.subitems ? a.summary : undefined}
      icon={a.icon}
      image={a.image}
      href={
        flags.subitems
          ? `/categoria/${a.slug}`
          : whatsappUrl(fillMessage(whatsapp.messages.category, { categoria: a.label }))
      }
      clone={clone}
    />
  ));

export function Hero() {
  return (
    <PulseFitHero
      title={hero.title}
      subtitle={hero.text}
      actions={
        <>
          <WhatsAppButton event="whatsapp_click_hero" size="lg" message={whatsapp.messages.prescription}>
            {hero.primaryCta}
          </WhatsAppButton>
          <Link
            href="/#como-funciona"
            className="btn-secondary inline-flex min-h-[54px] items-center justify-center rounded-2xl px-7 py-3.5 text-base font-bold"
          >
            {hero.secondaryCta}
          </Link>
        </>
      }
      footnote={
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-fm-indigo">
          {hero.trustLine.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-fm-green" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      }
      carousel={
        <PulseFitMarquee
          label="Áreas de atendimento"
          items={areaCards(false)}
          clonedItems={areaCards(true)}
        />
      }
    />
  );
}

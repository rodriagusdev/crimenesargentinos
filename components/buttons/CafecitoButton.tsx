"use client";

import Image from "next/image";
import { useT } from "@/hooks/useT";
import { defineMessages } from "@/lib/i18n/messages";
import { useAudioStore } from "@/stores/useAudioStore";

const CAFECITO_URL = "https://cafecito.app/crimenesargentinos";

const messages = defineMessages({
  es: { label: "Invitanos un cafecito", aria: "Invitanos un cafecito (se abre en una pestaña nueva)" },
  en: { label: "Buy us a coffee", aria: "Buy us a coffee on Cafecito (opens in a new tab)" },
});

const VARIANTS = {
  // Botón oficial de Cafecito (Acerca de)
  full: "rounded-xl shadow-[0_10px_24px_rgba(0,0,0,0.6)] hover:brightness-110",
  // Solo la taza, para ir al lado de otro botón sin sumar altura (panel del jugador)
  icon: "w-12 shrink-0 rounded-xl border-2 border-[#1c2c3e] bg-[#0c1421] text-base shadow-[0_12px_32px_rgba(0,0,0,0.65)] hover:border-amber-400/60 hover:bg-amber-950/20",
};

// Link a la página de donaciones del juego en cafecito.app
export default function CafecitoButton({ variant = "full" }: { variant?: keyof typeof VARIANTS }) {
  const t = useT(messages);
  const playSfx = useAudioStore((state) => state.playSfx);

  return (
    <a
      href={CAFECITO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("aria")}
      title={t("label")}
      onClick={() => playSfx("click")}
      onMouseEnter={() => playSfx("typewriter")}
      className={`inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 ${VARIANTS[variant]}`}
    >
      {variant === "full" ? (
        <Image src="/images/cafecito.png" alt="" width={720} height={151} sizes="220px" className="h-auto w-52" />
      ) : (
        <span aria-hidden>☕</span>
      )}
    </a>
  );
}

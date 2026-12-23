"use client";

import { useState } from "react";
import { useMounted } from "@/hooks/useMounted";
import dynamic from "next/dynamic";
import { useAppPathname } from "@/hooks/useAppPathname";
import { useAudioStore } from "@/stores/useAudioStore";
import { useT } from "@/hooks/useT";
import { defineMessages } from "@/lib/i18n/messages";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";

const messages = defineMessages({
  es: { unmute: "Activar audio", mute: "Silenciar todo", settings: "Ajustes de audio y volumen", muted: "MUTED" },
  en: { unmute: "Unmute audio", mute: "Mute all", settings: "Audio and volume settings", muted: "MUTED" },
});

const SoundSettingsModal = dynamic(
  () => import("../settings/SoundSettingsModal"),
  { ssr: false }
);

export default function GlobalAudioControl() {
  const mounted = useMounted();
  const [showSettings, setShowSettings] = useState(false);
  const t = useT(messages);

  const isMuted = useAudioStore((state) => state.isMuted);
  const masterVolume = useAudioStore((state) => state.masterVolume);
  const toggleMute = useAudioStore((state) => state.toggleMute);
  const pathname = useAppPathname();
  // A la derecha en /principal (tapaba la ficha del jugador); ahí va más arriba por el badge de Netlify (64 px de alto)
  const onRight = pathname === "/principal";

  // En el panel de admin no suena nada (SoundtrackPlayer corta música y ambiente) y el control tapaba contenido
  if (!mounted || pathname.startsWith("/admin")) return null;

  return (
    <>
      {/* Floating Audio Gadget */}
      <div
        className={`fixed ${onRight ? "right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))]" : "left-4 bottom-[max(1rem,env(safe-area-inset-bottom))]"} z-20 flex items-center gap-3`}
      >
        {pathname === "/principal" && <LanguageSwitcher />}
        <div
          className="
            flex items-center gap-1 p-1 rounded-2xl
            bg-[rgba(12,19,31,0.85)] hover:bg-[rgba(16,25,40,0.95)]
            border border-[rgba(255,243,199,0.2)] hover:border-[#E1C380]
            backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.65)]
            text-[#FFF3C7] transition-all duration-200 select-none
          "
        >
          {/* Quick Mute Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            title={isMuted ? t("unmute") : t("mute")}
            className="
              p-2 rounded-xl hover:bg-[rgba(255,243,199,0.1)]
              text-base transition-transform active:scale-90 cursor-pointer
            "
          >
            {isMuted || masterVolume === 0 ? "🔇" : "🔊"}
          </button>

          <div className="h-4 w-[1px] bg-[rgba(255,243,199,0.15)]" />

          {/* Open Full Audio Settings / Volume Sliders */}
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            title={t("settings")}
            className="
              flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl
              hover:bg-[rgba(255,243,199,0.1)] transition-colors cursor-pointer group
            "
          >
            <span className="font-mono text-xs font-bold tracking-wider text-[#E1C380]/90 group-hover:text-[#FFF3C7]">
              {isMuted ? t("muted") : `${Math.round(masterVolume * 100)}%`}
            </span>
            <span className="text-xs text-[#E1C380]/60 group-hover:text-[#E1C380] transition-transform duration-200 group-hover:rotate-45">
              ⚙️
            </span>
          </button>
        </div>
      </div>

      {/* Global Audio Settings Modal */}
      {showSettings && (
        <SoundSettingsModal
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </>
  );
}

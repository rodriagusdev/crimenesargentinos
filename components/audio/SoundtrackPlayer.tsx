"use client";

import { useEffect } from "react";
import { audioManager } from "@/lib/audioManager";
import { useAppPathname } from "@/hooks/useAppPathname";

export default function SoundtrackPlayer() {
  // El panel de admin es una herramienta de trabajo: sin música ni ambiente (y sin control de audio, ver GlobalAudioControl)
  const inAdmin = useAppPathname().startsWith("/admin");

  useEffect(() => {
    if (inAdmin) {
      // stop (no pause): así el primer clic dentro del panel tampoco los arranca
      audioManager.stopMusic();
      audioManager.stopAmbient();
      return;
    }
    // Request background music on client mount; the <audio> element is created (and downloaded) only on the first user gesture: starts with songdefault.mp3 and alternates with songdefault2.mp3 and songdefault3.mp3
    audioManager.startMusic();
    // Start subtle ambient soundscape: raindrops against window + occasional distant police radio & sirens
    audioManager.startAmbient();
  }, [inAdmin]);

  return null;
}

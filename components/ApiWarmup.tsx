"use client";

import { useEffect } from "react";
import { preconnect } from "react-dom";
import { API_URL } from "@/lib/api";

/**
 * La API está lejos: abrir la conexión tarda más que el pedido en sí. Se abre apenas carga la página, y el
 * /health (sin token, no toca la partida) la mantiene lista y despierta al servidor si estaba dormido.
 */
export default function ApiWarmup() {
  if (API_URL) preconnect(new URL(API_URL).origin, { crossOrigin: "anonymous" });

  useEffect(() => {
    if (!API_URL) return;
    fetch(`${API_URL}/health`).catch(() => {
      // si la API no responde, lo informa el primer pedido real
    });
  }, []);

  return null;
}

"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useT } from "@/hooks/useT";
import { useAudioStore } from "@/stores/useAudioStore";
import { BookletCard } from "@/components/rules/RulesBookParts";
import GameBackdrop, { CautionBar, GAME_BG } from "@/components/galeria/GameBackdrop";
import HomeNav from "@/components/home/HomeNav";
import CafecitoButton from "@/components/buttons/CafecitoButton";
import AboutBooklet from "./AboutBooklet";
import AboutMemberCard from "./AboutMemberCard";
import AboutSideDecor from "./AboutSideDecor";
import AboutTeamCarousel from "./AboutTeamCarousel";
import { aboutMessages } from "./AboutPage.messages";

type RoleKey =
  | "roleFrontend" | "roleArt" | "rolePm" | "roleScript" | "roleDbAdmin" | "roleBackend" | "roleDba" | "roleQa"
  | "roleAssets" | "roleDemos" | "roleGameDesign" | "roleIntegration" | "roleAssets2" | "roleDemos2" | "roleArt2";

const MEMBERS: { name: string; image: string; width: number; height: number; roles: RoleKey[] }[] = [
  { name: "Abigail Álvarez", image: "/images/about/abigail-alvarez.webp", width: 944, height: 1135, roles: ["roleBackend", "roleDbAdmin", "roleAssets"] },
  { name: "Agustina Barbaresi", image: "/images/about/agustina-barbaresi.webp", width: 788, height: 895, roles: ["rolePm", "roleGameDesign", "roleScript"] },
  { name: "Natalia Távora", image: "/images/about/natalia-tavora.webp", width: 1136, height: 1408, roles: ["roleBackend", "roleIntegration", "roleAssets2", "roleDemos2", "roleArt2", "roleDba", "roleQa"] },
  { name: "Rodrigo Cisterna", image: "/images/about/rodrigo-cisterna.webp", width: 1136, height: 1391, roles: ["roleFrontend", "roleArt", "roleAssets"] },
  { name: "Santiago Fernández Espinosa", image: "/images/about/santiago-fernandez-espinosa.webp", width: 1136, height: 1408, roles: ["roleFrontend", "roleArt", "roleGameDesign", "roleScript", "roleAssets", "roleDemos"] },
];

const PAGES = [
  { id: "project", number: "01", tab: "projectTab" },
  { id: "team", number: "02", tab: "teamTab" },
] as const;

// "Acerca de" sobre el fondo oscuro de las páginas públicas (barra transparente y cinta de precaución) con un cuadernillo
// del archivo al estilo del manual de /reglas: folio 01 con la presentación del proyecto y folio 02 con el carrusel de legajos
export default function AboutPage({ returnTo = "/login" }: { returnTo?: string }) {
  const t = useT(aboutMessages);
  const router = useRouter();
  const playSfx = useAudioStore((state) => state.playSfx);
  const [page, setPage] = useState(0);
  const [member, setMember] = useState(0);

  const selectMember = useCallback(
    (idx: number) => {
      if (idx === member || idx < 0 || idx >= MEMBERS.length) return;
      try {
        playSfx("opencasefile");
      } catch {}
      setMember(idx);
    },
    [member, playSfx],
  );

  const selectPage = useCallback(
    (idx: number) => {
      if (idx === page || idx < 0 || idx >= PAGES.length) return;
      try {
        playSfx("opencasefile");
      } catch {}
      setPage(idx);
    },
    [page, playSfx],
  );

  // Flechas para cambiar de folio y Esc para cerrar, igual que el manual. En el folio del equipo las flechas pasan
  // de un legajo a otro; antes del primero vuelven al folio anterior
  useEffect(() => {
    const onTeam = PAGES[page].id === "team";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        if (onTeam) selectMember(member + 1);
        else selectPage(page + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (onTeam && member > 0) selectMember(member - 1);
        else selectPage(page - 1);
      } else if (e.key === "Escape") router.push(returnTo);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, member, returnTo, router, selectPage, selectMember]);

  const current = PAGES[page];

  return (
    <div className={`relative ${GAME_BG} min-h-svh overflow-x-hidden px-4 pb-28 text-[#FFF3C7] sm:px-8 sm:pb-16`}>
      {/* La cinta cruza más inclinada: baja hasta la esquina inferior izquierda y pasa por detrás del cuadernillo */}
      <GameBackdrop belowNav topTape="top-[30rem] -rotate-[12deg] sm:top-[34rem] sm:-rotate-[16deg]" />
      <AboutSideDecor portraits={MEMBERS} />
      <div className="relative z-20 -mx-4 mb-6 sm:-mx-8">
        <HomeNav transparent />
      </div>
      <CautionBar className="max-w-5xl" />

      <main className="relative mx-auto flex max-w-5xl flex-col gap-6">

        <header className="flex flex-col items-center gap-3 text-center">
          <Image src="/images/logofinal.png" alt={t("logoAlt")} width={600} height={400} priority className="h-auto w-40 sm:w-52" />
          <p className="text-[10px] tracking-[0.3em] text-amber-400/90">{t("kicker")}</p>
          <p className="font-serif text-lg italic text-[#FFF3C7]/80 sm:text-xl">{t("heroSubtitle")}</p>
        </header>

        <AboutBooklet
          labels={{
            title: t("gameTitle"),
            subtitle: t("subtitle"),
            spine: t("spine"),
            pageOf: t("pageOf", { n: page + 1, total: PAGES.length }),
            prev: t("prev"),
            next: t("next"),
            finish: t("finish"),
            sealTop: t("sealTop"),
            sealBottom: t("sealBottom"),
          }}
          meta={
            <>
              <div>
                <span className="font-semibold text-[#7d6850]">{t("authorityLabel")}</span>
                <span className="font-bold text-[#2d2217]">{t("authority")}</span>
              </div>
              <div className="hidden lg:block">
                <span className="font-semibold text-[#7d6850]">{t("sectionLabel")}</span>
                <span className="font-bold text-[#2d2217]">{t(current.tab)}</span>
              </div>
              <div>
                <span className="font-semibold text-[#7d6850]">{t("agentsLabel")}</span>
                <span className="font-bold text-[#2d2217]">{String(MEMBERS.length).padStart(2, "0")}</span>
              </div>
            </>
          }
          tabs={PAGES.map((p) => ({ id: p.id, number: p.number, label: t(p.tab) }))}
          page={page}
          onSelectPage={selectPage}
          returnTo={returnTo}
        >
          {current.id === "project" ? (
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              <BookletCard num="01" title={t("fileLabel")}>
                <p className="font-serif text-sm leading-7 sm:text-[15px] sm:leading-8">
                  {t("introStart")}
                  <em>Carmen Sandiego</em>
                  {t("introEnd")}
                </p>
              </BookletCard>
              {/* Caja final como la del manual: lleva al folio del equipo */}
              <div className="flex flex-col items-center justify-between gap-4 rounded border-2 border-[#9e835c] bg-gradient-to-r from-[#f0e6cf] via-[#f7f1e1] to-[#ede2ca] p-4 shadow-sm sm:flex-row sm:p-5">
                <div>
                  <div className="font-serif text-xs font-bold uppercase tracking-wider text-[#3d2e1c] sm:text-sm">{t("meetTitle")}</div>
                  <div className="mt-1 font-serif text-xs text-[#52412e] sm:text-[13px]">{t("meetBody", { n: MEMBERS.length })}</div>
                </div>
                <button
                  type="button"
                  onClick={() => selectPage(1)}
                  className="w-full shrink-0 whitespace-nowrap rounded border-2 border-[#52412d] bg-[#3a2d1e] px-6 py-2.5 text-center font-serif text-xs font-bold tracking-wider text-[#f5ebd7] shadow-md transition-all hover:scale-105 hover:bg-[#271d12] active:scale-95 sm:w-auto sm:text-sm"
                >
                  {t("meetButton")}
                </button>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex max-w-4xl flex-col gap-2">
              <p className="font-serif text-xs italic leading-relaxed text-[#2e2419] sm:text-sm">{t("teamLead", { n: MEMBERS.length })}</p>
              <AboutTeamCarousel
                index={member}
                onSelect={selectMember}
                names={MEMBERS.map((m) => m.name.split(" ")[0])}
                labels={{
                  prev: t("memberPrev"),
                  next: t("memberNext"),
                  counter: t("memberCounter", { n: member + 1, total: MEMBERS.length }),
                }}
              >
                {MEMBERS.map((m, i) => (
                  <AboutMemberCard
                    key={m.image}
                    image={m.image}
                    name={m.name}
                    roles={m.roles.map((r) => t(r))}
                    labels={{ file: t("fileLabelCard"), specialty: t("specialty") }}
                    width={m.width}
                    height={m.height}
                    order={i}
                  />
                ))}
              </AboutTeamCarousel>
            </div>
          )}
        </AboutBooklet>

        <div className="flex justify-center">
          <CafecitoButton />
        </div>
        <p className="mx-auto max-w-md text-center font-serif text-xs italic text-[#FFF3C7]/50">{t("privacy")}</p>
      </main>
    </div>
  );
}

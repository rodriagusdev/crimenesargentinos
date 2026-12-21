"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppPathname } from "@/hooks/useAppPathname";
import { ReactNode, useMemo, useState } from "react";
import { adminGroups, adminGroupTitles, adminTables, type AdminGroup } from "@/lib/adminTables";
import { getUserIdentity } from "@/lib/auth";
import { useAdminGuard } from "@/hooks/useAdminGuard";
import { useT } from "@/hooks/useT";
import { useLocale } from "@/stores/useLocaleStore";
import { useGameSessionStore } from "@/stores/useGameSessionStore";
import { adminShellMessages } from "./AdminShell.messages";
import AdminIcon, { AdminIconName } from "./AdminIcon";

export const STATS_PATH = "/admin/estadisticas";

const groupIcons: Record<AdminGroup, AdminIconName> = {
  cases: "folder",
  map: "map",
  dialogs: "chat",
  suspects: "user",
};

// Marco del panel: barra lateral con las tablas agrupadas, barra superior con la ruta y control de acceso por rol
export default function AdminShell({ children }: { children: ReactNode }) {
  const t = useT(adminShellMessages);
  const locale = useLocale();
  const allowed = useAdminGuard();
  const pathname = useAppPathname();
  const router = useRouter();
  // En celular la barra lateral es un cajón; guardar la ruta donde se abrió lo cierra solo al navegar
  const [menuOpenAt, setMenuOpenAt] = useState<string | null>(null);
  const menuOpen = menuOpenAt === pathname;

  const identity = useMemo(() => (allowed ? getUserIdentity() : { name: "", email: "" }), [allowed]);

  if (!allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0f18] text-slate-400 text-sm">
        {t("checking")}
      </div>
    );
  }

  const current = adminTables.find((t) => pathname === `/admin/${t.key}`);

  const logout = () => {
    try {
      localStorage.removeItem("auth_token");
      sessionStorage.clear();
    } catch {
      // sin acceso a storage
    }
    useGameSessionStore.getState().resetSession();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex bg-[#0a0f18] text-slate-200">
      {/* ── Barra lateral (cajón en celular) ── */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setMenuOpenAt(null)} aria-hidden="true" />
      )}
      <aside
        id="admin-sidebar"
        onKeyDown={(e) => e.key === "Escape" && setMenuOpenAt(null)}
        className={`fixed inset-y-0 left-0 z-40 w-64 max-w-[85vw] shrink-0 bg-[#0d1421] border-r border-white/[0.06] flex flex-col h-dvh transition-transform duration-200 md:sticky md:top-0 md:z-auto md:h-screen md:translate-x-0 ${
          menuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center h-16 border-b border-white/[0.06]">
          <Link href="/admin" className="flex-1 min-w-0 flex items-center gap-3 px-5 h-full">
            <span className="size-8 rounded-lg bg-[#E1C380] text-[#0a0f18] text-xs font-bold flex items-center justify-center">CA</span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-slate-100">Crímenes Argentinos</span>
              <span className="text-[11px] text-slate-500">{t("administration")}</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpenAt(null)}
            aria-label={t("closeMenu")}
            className="md:hidden mr-3 size-9 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"
          >
            <AdminIcon name="close" className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-5">
          <Link
            href="/admin"
            className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
              pathname === "/admin" ? "bg-white/[0.06] text-white" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
            }`}
          >
            <AdminIcon name="home" />
            {t("home")}
          </Link>
          <Link
            href={STATS_PATH}
            className={`-mt-4 flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
              pathname === STATS_PATH ? "bg-white/[0.06] text-white" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
            }`}
          >
            <AdminIcon name="chart" />
            {t("stats")}
          </Link>

          {adminGroups.map((group) => (
            <div key={group} className="flex flex-col gap-0.5">
              <span className="flex items-center gap-2 px-3 mb-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                <AdminIcon name={groupIcons[group]} className="size-3.5" />
                {adminGroupTitles[group][locale]}
              </span>
              {adminTables
                .filter((table) => table.group === group)
                .map((table) => {
                  const active = current?.key === table.key;
                  return (
                    <Link
                      key={table.key}
                      href={`/admin/${table.key}`}
                      className={`relative px-3 py-1.5 pl-8 rounded-md text-sm transition-colors ${
                        active ? "bg-[#E1C380]/10 text-[#E1C380] font-medium" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
                      }`}
                    >
                      {active && <span className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-full bg-[#E1C380]" />}
                      {table.title[locale]}
                    </Link>
                  );
                })}
            </div>
          ))}
        </nav>

        <div className="border-t border-white/[0.06] p-3 flex flex-col gap-1">
          <div className="flex items-center gap-3 px-2 py-2">
            <span className="size-8 rounded-full bg-white/[0.06] text-slate-300 text-xs font-semibold flex items-center justify-center uppercase">
              {identity.name.slice(0, 2) || "AD"}
            </span>
            <span className="min-w-0 flex flex-col leading-tight">
              <span className="text-sm text-slate-200 truncate">{identity.name || t("admin")}</span>
              <span className="text-[11px] text-slate-500 truncate">{identity.email}</span>
            </span>
          </div>
          <Link href="/principal" className="flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]">
            <AdminIcon name="arrowLeft" />
            {t("toGame")}
          </Link>
          <button onClick={logout} className="flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm text-slate-400 hover:text-slate-200 hover:bg-white/[0.03] text-left">
            <AdminIcon name="logout" />
            {t("logout")}
          </button>
        </div>
      </aside>

      {/* ── Contenido ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 shrink-0 border-b border-white/[0.06] bg-[#0a0f18]/80 backdrop-blur sticky top-0 z-20 flex items-center gap-3 px-4 md:px-8">
          <button
            type="button"
            onClick={() => setMenuOpenAt(pathname)}
            aria-label={t("openMenu")}
            aria-controls="admin-sidebar"
            aria-expanded={menuOpen}
            className="md:hidden -ml-1 size-9 shrink-0 rounded-md flex items-center justify-center text-slate-300 hover:bg-white/[0.06]"
          >
            <AdminIcon name="menu" className="size-5" />
          </button>
          <nav className="min-w-0 flex items-center gap-2 text-sm text-slate-500 whitespace-nowrap overflow-hidden">
            <Link href="/admin" className="hover:text-slate-300">
              {t("panel")}
            </Link>
            {pathname === STATS_PATH && (
              <>
                <span>/</span>
                <span className="text-slate-200">{t("stats")}</span>
              </>
            )}
            {current && (
              <>
                <span>/</span>
                <span className="hidden sm:inline">{adminGroupTitles[current.group][locale]}</span>
                <span className="hidden sm:inline">/</span>
                <span className="text-slate-200 truncate">{current.title[locale]}</span>
              </>
            )}
          </nav>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar_tmp";
import Topbar from "./Topbar_tmp";

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-full flex flex-col bg-[rgb(var(--bg))]">
      <Topbar
        onOpenMenu={() => setMobileOpen(true)}
      />

      <div className="flex-1 w-full">
        <div className="mx-auto flex h-full max-w-7xl gap-6 px-4 py-6">
          {/* Sidebar fixa (desktop) */}
          <div className="hidden md:block">
            <Sidebar />
          </div>

          <main className="min-w-0 flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Drawer mobile */}
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Sidebar onNavigate={() => setMobileOpen(false)} />
      </MobileDrawer>
    </div>
  );
}

function MobileDrawer({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      {/* backdrop */}
      <button
        aria-label="Fechar menu"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* painel */}
      <div className="absolute left-0 top-0 h-full w-80 max-w-[85%] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="text-sm font-semibold text-slate-900">Menu</div>
          <button
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-50"
          >
            ✕
          </button>
        </div>

        <div className="p-3">{children}</div>
      </div>
    </div>
  );
}

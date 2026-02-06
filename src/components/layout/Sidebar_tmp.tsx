import { NavLink } from "react-router-dom";

type SidebarProps = {
  onNavigate?: () => void;
};

const linkBase =
  "block rounded-lg px-3 py-2 text-sm transition";
const linkActive =
  "bg-slate-50 text-[rgb(var(--primary))] font-medium";
const linkIdle =
  "text-slate-700 hover:bg-slate-50";

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 md:w-64 rounded-xl border bg-white p-3">
      <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Navegação
      </div>

      <nav className="space-y-1">
        <NavLink
          to="/clientes"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkIdle}`
          }
        >
          Clientes
        </NavLink>

        <NavLink
          to="/contratos"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkIdle}`
          }
        >
          Contratos
        </NavLink>

        <NavLink
          to="/tarefas"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkIdle}`
          }
        >
          Tarefas
        </NavLink>
      </nav>
    </aside>
  );
}

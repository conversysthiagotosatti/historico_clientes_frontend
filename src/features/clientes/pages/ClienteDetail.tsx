import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { listarClientes } from "../api";
import { Link } from "react-router-dom";

export default function ClientesList() {
  const [search, setSearch] = useState("");

  const queryKey = useMemo(() => ["clientes", { search }], [search]);

  const { data, isLoading, isError } = useQuery({
    queryKey,
    queryFn: () => listarClientes(search),
  });

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Clientes</h1>
          <p className="text-sm text-[rgb(var(--muted))]">
            Cadastro e histórico de contratos e tarefas
          </p>
        </div>

        <Link
          to="/clientes/novo"
          className="rounded-xl bg-[rgb(var(--primary))] px-4 py-2 text-sm font-medium text-white hover:bg-[rgb(var(--primary-2))]"
        >
          Novo cliente
        </Link>
      </header>

      <div className="rounded-xl border bg-white p-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome, documento, e-mail..."
          className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]"
        />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="px-4 py-3 text-sm font-medium">Lista</div>

        {isLoading && <div className="px-4 py-6 text-sm">Carregando...</div>}
        {isError && (
          <div className="px-4 py-6 text-sm text-red-600">
            Erro ao carregar clientes
          </div>
        )}

        {!isLoading && data && (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Documento</th>
                <th className="px-4 py-3">E-mail</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {data.map((c) => (
                <tr key={c.id} className="border-t hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">{c.nome}</td>
                  <td className="px-4 py-3 text-[rgb(var(--muted))]">
                    {c.documento ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-[rgb(var(--muted))]">
                    {c.email ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/clientes/${c.id}`}
                      className="text-[rgb(var(--primary))] hover:underline"
                    >
                      Abrir
                    </Link>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-sm" colSpan={4}>
                    Nenhum cliente encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

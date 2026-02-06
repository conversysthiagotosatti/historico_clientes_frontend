import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const data = await login({ username, password });

      if (!data?.access) {
        throw new Error("Resposta inválida do servidor (sem token).");
      }

      localStorage.setItem("access_token", data.access);
      if (data.refresh) localStorage.setItem("refresh_token", data.refresh);

      // (opcional) guardar user para Topbar
      localStorage.setItem("user", JSON.stringify({ username }));

      // (opcional) guardar user para topbar depois
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/clientes", { replace: true });
    } catch (err: any) {
      const status = err?.response?.status;
      const serverMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message;

      if (status === 401) {
        setErrorMsg("Usuário ou senha inválidos.");
      } else {
        setErrorMsg(serverMsg || "Erro ao efetuar login.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full w-full bg-[rgb(var(--bg))]">
      {/* “faixa” azul no topo (estilo corporativo) */}
      <div className="h-40 w-full bg-[rgb(var(--primary))]" />

      <div className="-mt-20 mx-auto w-full max-w-md px-4">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          {/* Logo */}
          <div className="mb-6 flex items-center justify-center">
            <img
              src="/logo-conversys.svg"
              alt="Conversys"
              className="h-10 w-auto"
            />
          </div>

          <h1 className="text-xl font-semibold">Acessar</h1>
          <p className="mt-1 text-sm text-[rgb(var(--muted))]">
            Entre com suas credenciais para acessar o sistema.
          </p>

          {errorMsg && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
            <label className="text-sm font-medium">Usuário</label>
            <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                placeholder="nome.usuario"
                className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]"
                required
            />
            </div>

            <div>
              <label className="text-sm font-medium">Senha</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]"
                required
              />
            </div>

            <button
            type="submit"
            disabled={loading}
            className="
                w-full
                rounded-xl
                bg-[rgb(var(--primary))]
                px-4
                py-2.5
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-[rgb(var(--primary-2))]
                focus:outline-none
                focus:ring-2
                focus:ring-white/40
                disabled:cursor-not-allowed
                disabled:opacity-60
            "
            >
            {loading ? "Entrando..." : "Entrar"}
            </button>


            <div className="text-center text-xs text-[rgb(var(--muted))]">
              Problemas para acessar? Contate o administrador.
            </div>
          </form>
        </div>

        <div className="mt-6 text-center text-xs text-[rgb(var(--muted))]">
          © {new Date().getFullYear()} Conversys
        </div>
      </div>
    </div>
  );
}

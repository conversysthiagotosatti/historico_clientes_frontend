import { useEffect, useRef, useState } from "react";
import "./Topbar_tmp.css";

type TopbarProps = {
  onOpenMenu?: () => void;
};

function doLogout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
  window.location.href = "/login";
}

export default function Topbar({ onOpenMenu }: TopbarProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}") || {};
  const username = user.username || "Usuário";
  const email = user.email || ""; // opcional

  const iniciais = username
    .split(" ")
    .map((p: string) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="topbar__left">
          {onOpenMenu && (
            <button
              className="topbar__menuBtn"
              onClick={onOpenMenu}
              aria-label="Abrir menu"
              type="button"
            >
              ☰
            </button>
          )}

          <img
            src="/logo-conversys.svg"
            alt="Conversys"
            className="topbar__logo"
          />
        </div>

        <div className="userBtnWrap" ref={ref}>
          <button
            className="userBtn"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={open}
          >
            <div className="userText">
              <div className="userName">{username}</div>
              {email ? <div className="userSub">{email}</div> : null}
            </div>
            <div className="avatar">{iniciais}</div>
          </button>

          {open && (
            <div className="dropdown" role="menu">
              <button
                type="button"
                className="dropdownBtn dropdownBtn--danger"
                onClick={doLogout}
              >
                Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

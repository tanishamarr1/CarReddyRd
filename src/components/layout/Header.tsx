import { NavLink, useNavigate } from "react-router-dom";
import { Search, Bell, Plus, LogOut } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

const nav = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/inventario", label: "Inventario" },
  { to: "/clientes", label: "Clientes" },
  { to: "/ventas", label: "Ventas" },
  { to: "/reportes", label: "Reportes" },
  { to: "/configuracion", label: "Configuración" },
];

export function Header() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  const iniciales = profile?.nombre
    ? profile.nombre
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
    : "CR";

  return (
    <header className="sticky top-0 z-20 bg-base/85 backdrop-blur-xl border-b border-surface-border">
      <div className="max-w-[1600px] mx-auto px-6">
        {/* fila superior: marca + búsqueda + acciones */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 rounded-full ring-brand p-[2px] shrink-0">
              <img
                src="/logo.jpg"
                alt="CarReddyRD"
                className="h-full w-full rounded-full object-cover border-2 border-base"
              />
            </div>
            <div className="leading-none">
              <p className="font-wordmark font-extrabold text-[15px] tracking-tight">
                Car<span className="text-gradient">Reddy</span>RD
              </p>
              <p className="text-[10px] text-ink-faint mt-0.5 tracking-wide">
                CALIDAD Y MEJOR PRECIO
              </p>
            </div>
          </div>

          <div className="relative hidden md:block flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-faint" />
            <Input placeholder="Buscar vehículo, VIN, cliente…" className="pl-9" />
          </div>

          <div className="flex items-center gap-2.5">
            <Button variant="ghost" size="icon" aria-label="Notificaciones">
              <Bell className="h-4 w-4" />
            </Button>
            <Button size="sm" onClick={() => navigate("/inventario")}>
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Agregar vehículo</span>
            </Button>
            <div className="flex items-center gap-2 pl-1">
              <div className="h-8 w-8 rounded-full bg-brand-gradient flex items-center justify-center text-[11px] font-bold text-black">
                {iniciales}
              </div>
              <button
                onClick={signOut}
                className="h-8 w-8 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-raised flex items-center justify-center"
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* fila inferior: navegación horizontal tipo "piso de exhibición" */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-0 -mb-px">
          {nav.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <span className="absolute left-3.5 right-3.5 -bottom-px h-[2px] bg-brand-gradient rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

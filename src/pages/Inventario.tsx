import { useMemo, useState } from "react";
import { LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { vehiculos } from "@/lib/mockData";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatMileage, cn } from "@/lib/utils";

const marcas = Array.from(new Set(vehiculos.map((v) => v.marca)));

export default function Inventario() {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [marca, setMarca] = useState<string>("todas");

  const filtered = useMemo(() => {
    return vehiculos.filter((v) => {
      const matchesQuery =
        `${v.marca} ${v.modelo} ${v.vin}`.toLowerCase().includes(query.toLowerCase());
      const matchesMarca = marca === "todas" || v.marca === marca;
      return matchesQuery && matchesMarca;
    });
  }, [query, marca]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-faint" />
          <Input
            placeholder="Buscar por marca, modelo o VIN…"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            className="h-10 rounded-lg bg-surface-raised border border-surface-border px-3 text-sm text-ink outline-none focus:border-magenta/50"
          >
            <option value="todas">Todas las marcas</option>
            {marcas.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <Button variant="secondary" size="md">
            <SlidersHorizontal className="h-4 w-4" />
            Filtros
          </Button>
          <div className="flex items-center rounded-lg border border-surface-border bg-surface-raised p-0.5">
            <button
              onClick={() => setView("grid")}
              className={cn(
                "h-8 w-8 rounded-md flex items-center justify-center",
                view === "grid" ? "bg-magenta/15 text-magenta" : "text-ink-muted"
              )}
              aria-label="Vista de tarjetas"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("table")}
              className={cn(
                "h-8 w-8 rounded-md flex items-center justify-center",
                view === "table" ? "bg-magenta/15 text-magenta" : "text-ink-muted"
              )}
              aria-label="Vista de tabla"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Search}
            title="Sin resultados"
            description="No encontramos vehículos que coincidan con tu búsqueda. Prueba con otro término o ajusta los filtros."
          />
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((v, i) => (
            <VehicleCard key={v.id} vehiculo={v} delay={i * 0.04} />
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-border text-left text-xs text-ink-muted">
                <th className="px-4 py-3 font-medium">Vehículo</th>
                <th className="px-4 py-3 font-medium">Año</th>
                <th className="px-4 py-3 font-medium">Precio</th>
                <th className="px-4 py-3 font-medium">Millaje</th>
                <th className="px-4 py-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-surface-border last:border-0 hover:bg-surface-raised/60">
                  <td className="px-4 py-3">
                    <Link to={`/inventario/${v.id}`} className="flex items-center gap-3">
                      <img src={v.fotoPrincipal} className="h-10 w-14 rounded-md object-cover" alt="" />
                      <div>
                        <p className="font-medium">{v.marca} {v.modelo}</p>
                        <p className="text-xs text-ink-muted">{v.version}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{v.anio}</td>
                  <td className="px-4 py-3 font-medium text-gradient">{formatCurrency(v.precioVenta)}</td>
                  <td className="px-4 py-3 text-ink-muted">{formatMileage(v.millaje)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge estado={v.estado} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

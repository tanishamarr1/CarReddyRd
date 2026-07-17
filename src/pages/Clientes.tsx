import { Plus, Users } from "lucide-react";
import { clientes, ventas, vehiculos } from "@/lib/mockData";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function Clientes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-muted">{clientes.length} clientes registrados</p>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Nuevo cliente
        </Button>
      </div>

      {clientes.length === 0 ? (
        <div className="card">
          <EmptyState icon={Users} title="Sin clientes" description="Registra tu primer cliente para comenzar." />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {clientes.map((c) => {
            const compras = ventas.filter((v) => v.clienteId === c.id);
            return (
              <div key={c.id} className="card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-semibold">{c.nombre}</h3>
                    <p className="text-xs text-ink-muted mt-0.5">{c.documento}</p>
                  </div>
                  <div className="h-9 w-9 rounded-full bg-magenta/10 flex items-center justify-center text-magenta font-display text-sm font-semibold">
                    {c.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                </div>
                <div className="mt-4 space-y-1 text-sm text-ink-muted">
                  <p>{c.telefono}</p>
                  <p>{c.correo}</p>
                  <p>{c.direccion}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-surface-border">
                  <p className="text-xs text-ink-muted mb-2">Historial de compras</p>
                  {compras.length === 0 ? (
                    <p className="text-sm text-ink-faint">Sin compras aún</p>
                  ) : (
                    compras.map((v) => {
                      const vehiculo = vehiculos.find((x) => x.id === v.vehiculoId);
                      return (
                        <div key={v.id} className="flex items-center justify-between text-sm py-1">
                          <span>{vehiculo?.marca} {vehiculo?.modelo} · {formatDate(v.fecha)}</span>
                          <span className="font-medium">{formatCurrency(v.precioFinal)}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, FileText, Plus, Receipt } from "lucide-react";
import { vehiculos, gastos as allGastos } from "@/lib/mockData";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate, formatMileage } from "@/lib/utils";

const specRows = (v: (typeof vehiculos)[number]) => [
  { label: "VIN", value: v.vin },
  { label: "Motor", value: v.motor },
  { label: "Cilindraje", value: v.cilindraje },
  { label: "Combustible", value: v.combustible },
  { label: "Transmisión", value: v.transmision },
  { label: "Tracción", value: v.traccion },
  { label: "Puertas", value: String(v.puertas) },
  { label: "Pasajeros", value: String(v.pasajeros) },
  { label: "Millaje", value: formatMileage(v.millaje) },
  { label: "Procedencia", value: v.procedencia },
  { label: "Ubicación", value: v.ubicacion },
  { label: "Fecha de entrada", value: formatDate(v.fechaEntrada) },
];

export default function VehicleDetail() {
  const { id } = useParams();
  const vehiculo = vehiculos.find((v) => v.id === id);
  const [active, setActive] = useState(0);

  if (!vehiculo) {
    return (
      <EmptyState icon={FileText} title="Vehículo no encontrado" description="Este vehículo no existe o fue eliminado." />
    );
  }

  const gastos = allGastos.filter((g) => g.vehiculoId === vehiculo.id);
  const totalGastos = gastos.reduce((s, g) => s + g.monto, 0);
  const rentabilidad = vehiculo.precioVenta - vehiculo.precioCompra - totalGastos;

  return (
    <div className="space-y-6">
      <Link to="/inventario" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" />
        Volver al inventario
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="card overflow-hidden">
            <img src={vehiculo.fotos[active]} alt="" className="w-full h-[420px] object-cover" />
          </div>
          {vehiculo.fotos.length > 1 && (
            <div className="flex gap-3">
              {vehiculo.fotos.map((f, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-16 w-24 rounded-lg overflow-hidden border-2 ${
                    i === active ? "border-magenta" : "border-transparent opacity-60"
                  }`}
                >
                  <img src={f} className="h-full w-full object-cover" alt="" />
                </button>
              ))}
            </div>
          )}

          <div className="card p-6">
            <h2 className="font-display font-semibold mb-4">Especificaciones</h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-4">
              {specRows(vehiculo).map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-ink-muted">{s.label}</dt>
                  <dd className="text-sm font-medium mt-0.5">{s.value}</dd>
                </div>
              ))}
            </dl>
            {vehiculo.observaciones && (
              <div className="mt-5 pt-5 border-t border-surface-border">
                <dt className="text-xs text-ink-muted mb-1">Observaciones</dt>
                <p className="text-sm">{vehiculo.observaciones}</p>
              </div>
            )}
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold">Gastos</h2>
              <Button size="sm" variant="secondary">
                <Plus className="h-3.5 w-3.5" />
                Agregar gasto
              </Button>
            </div>
            {gastos.length === 0 ? (
              <EmptyState icon={Receipt} title="Sin gastos registrados" description="Aún no se han agregado gastos para este vehículo." />
            ) : (
              <div className="space-y-2">
                {gastos.map((g) => (
                  <div key={g.id} className="flex items-center justify-between py-2 border-b border-surface-border last:border-0">
                    <div>
                      <p className="text-sm font-medium">{g.categoria}</p>
                      <p className="text-xs text-ink-muted">{formatDate(g.fecha)}</p>
                    </div>
                    <span className="text-sm font-medium">{formatCurrency(g.monto)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <StatusBadge estado={vehiculo.estado} />
            <h1 className="font-display text-xl font-semibold mt-3 leading-tight">
              {vehiculo.marca} {vehiculo.modelo}
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              {vehiculo.anio} · {vehiculo.version} · {vehiculo.color}
            </p>
            <p className="font-display text-3xl font-semibold text-gradient mt-4">
              {formatCurrency(vehiculo.precioVenta)}
            </p>
            <div className="flex gap-2 mt-5">
              <Button className="flex-1">Marcar como vendido</Button>
              <Button variant="secondary" className="flex-1">Editar</Button>
            </div>
          </div>

          <div className="card p-6 space-y-3">
            <h2 className="font-display font-semibold mb-1">Rentabilidad</h2>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Precio de compra</span>
              <span>{formatCurrency(vehiculo.precioCompra)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Gastos totales</span>
              <span>{formatCurrency(totalGastos)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Precio de venta</span>
              <span>{formatCurrency(vehiculo.precioVenta)}</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-surface-border">
              <span className="text-sm font-medium">Ganancia proyectada</span>
              <span className="font-display font-semibold text-status-available">
                {formatCurrency(rentabilidad)}
              </span>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-semibold">Documentos</h2>
              <Button size="sm" variant="secondary">
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
            <EmptyState
              icon={FileText}
              title="Sin documentos"
              description="Sube la matrícula, factura o título de este vehículo."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

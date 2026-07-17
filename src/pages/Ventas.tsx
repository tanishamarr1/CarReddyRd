import { Plus, Receipt } from "lucide-react";
import { ventas, vehiculos, clientes } from "@/lib/mockData";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function Ventas() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-muted">{ventas.length} ventas registradas</p>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Registrar venta
        </Button>
      </div>

      {ventas.length === 0 ? (
        <div className="card">
          <EmptyState icon={Receipt} title="Sin ventas" description="Registra tu primera venta para verla aquí." />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-border text-left text-xs text-ink-muted">
                <th className="px-4 py-3 font-medium">Vehículo</th>
                <th className="px-4 py-3 font-medium">Cliente</th>
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Método de pago</th>
                <th className="px-4 py-3 font-medium">Precio final</th>
                <th className="px-4 py-3 font-medium">Utilidad</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map((v) => {
                const vehiculo = vehiculos.find((x) => x.id === v.vehiculoId)!;
                const cliente = clientes.find((x) => x.id === v.clienteId)!;
                const utilidad = v.precioFinal - vehiculo.precioCompra;
                return (
                  <tr key={v.id} className="border-b border-surface-border last:border-0">
                    <td className="px-4 py-3 font-medium">{vehiculo.marca} {vehiculo.modelo}</td>
                    <td className="px-4 py-3 text-ink-muted">{cliente.nombre}</td>
                    <td className="px-4 py-3 text-ink-muted">{formatDate(v.fecha)}</td>
                    <td className="px-4 py-3 text-ink-muted">{v.metodoPago}</td>
                    <td className="px-4 py-3 font-medium">{formatCurrency(v.precioFinal)}</td>
                    <td className="px-4 py-3 font-medium text-status-available">{formatCurrency(utilidad)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

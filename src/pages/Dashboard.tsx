import { Car, DollarSign, TrendingUp, Clock3 } from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { StatCard } from "@/components/ui/StatCard";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { vehiculos, ventasPorMes } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";

export default function Dashboard() {
  const disponibles = vehiculos.filter((v) => v.estado === "disponible");
  const vendidos = vehiculos.filter((v) => v.estado === "vendido");
  const valorInventario = disponibles.reduce((sum, v) => sum + v.precioVenta, 0);
  const recientes = [...vehiculos]
    .sort((a, b) => +new Date(b.fechaEntrada) - +new Date(a.fechaEntrada))
    .slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Vehículos disponibles" value={String(disponibles.length)} icon={Car} delay={0} />
        <StatCard
          label="Valor del inventario"
          value={formatCurrency(valorInventario)}
          icon={DollarSign}
          delay={0.05}
        />
        <StatCard
          label="Ganancia del mes"
          value={formatCurrency(31400)}
          icon={TrendingUp}
          trend="+18% vs jun"
          trendUp
          delay={0.1}
        />
        <StatCard
          label="Vehículos vendidos"
          value={String(vendidos.length)}
          icon={Clock3}
          delay={0.15}
        />
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-semibold">Ganancia mensual</h2>
            <p className="text-xs text-ink-muted mt-0.5">Últimos 6 meses</p>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ventasPorMes} margin={{ left: -20, top: 8 }}>
              <defs>
                <linearGradient id="ganancia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6A3D" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#FF6A3D" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#26262F" vertical={false} />
              <XAxis dataKey="mes" stroke="#595964" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#595964" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "#1A1A21",
                  border: "1px solid #26262F",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="ganancia" stroke="#FF6A3D" strokeWidth={2} fill="url(#ganancia)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold">Agregados recientemente</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {recientes.map((v, i) => (
            <VehicleCard key={v.id} vehiculo={v} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </div>
  );
}

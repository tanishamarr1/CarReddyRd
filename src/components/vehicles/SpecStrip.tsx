import { Fuel, Gauge, Cog, Compass } from "lucide-react";
import { Vehiculo } from "@/types";
import { formatMileage } from "@/lib/utils";

/**
 * The app's signature motif: a horizontal, gauge-cluster style readout
 * of the vehicle's core specs, set in mono type like an instrument panel.
 * Reused on cards, tables, and the detail view for visual continuity.
 */
export function SpecStrip({ vehiculo }: { vehiculo: Vehiculo }) {
  const items = [
    { icon: Gauge, value: formatMileage(vehiculo.millaje) },
    { icon: Cog, value: vehiculo.transmision.split(" ")[0] },
    { icon: Fuel, value: vehiculo.combustible },
    { icon: Compass, value: vehiculo.traccion },
  ];

  return (
    <div className="flex items-center divide-x divide-surface-border rounded-lg border border-surface-border bg-base/60 font-mono text-[11px] text-ink-muted">
      {items.map(({ icon: Icon, value }, i) => (
        <div key={i} className="flex items-center gap-1.5 px-2.5 py-1.5 flex-1 justify-center">
          <Icon className="h-3 w-3 text-amber/80" strokeWidth={2} />
          <span className="truncate">{value}</span>
        </div>
      ))}
    </div>
  );
}

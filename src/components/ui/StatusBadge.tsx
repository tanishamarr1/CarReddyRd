import { cn } from "@/lib/utils";
import { EstadoVehiculo } from "@/types";

const config: Record<EstadoVehiculo, { label: string; dot: string; text: string }> = {
  disponible: { label: "Disponible", dot: "bg-status-available", text: "text-status-available" },
  reservado: { label: "Reservado", dot: "bg-status-reserved", text: "text-status-reserved" },
  vendido: { label: "Vendido", dot: "bg-status-sold", text: "text-status-sold" },
};

export function StatusBadge({ estado }: { estado: EstadoVehiculo }) {
  const c = config[estado];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface-raised/80 px-2.5 py-1 text-xs font-medium backdrop-blur",
        c.text
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {c.label}
    </span>
  );
}

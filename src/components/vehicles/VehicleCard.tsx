import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Vehiculo } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SpecStrip } from "./SpecStrip";

export function VehicleCard({ vehiculo, delay = 0 }: { vehiculo: Vehiculo; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Link
        to={`/inventario/${vehiculo.id}`}
        className="group card overflow-hidden block hover:border-magenta/40 transition-colors"
      >
        <div className="relative h-52 overflow-hidden bg-surface-raised">
          <img
            src={vehiculo.fotoPrincipal}
            alt={`${vehiculo.marca} ${vehiculo.modelo}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3">
            <StatusBadge estado={vehiculo.estado} />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
        </div>
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-display font-semibold text-base leading-tight">
              {vehiculo.marca} {vehiculo.modelo}
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              {vehiculo.anio} · {vehiculo.version}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-gradient">
              {formatCurrency(vehiculo.precioVenta)}
            </span>
          </div>
          <SpecStrip vehiculo={vehiculo} />
        </div>
      </Link>
    </motion.div>
  );
}

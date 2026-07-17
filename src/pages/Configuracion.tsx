import { Instagram } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function Configuracion() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="card p-6 space-y-4">
        <h2 className="font-display font-semibold">Datos del dealer</h2>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-ink-muted">Nombre del dealer</label>
          <Input defaultValue="CarReddyRD" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-ink-muted">Instagram</label>
          <div className="relative">
            <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-faint" />
            <Input defaultValue="@car_reddy_rd" className="pl-9" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink-muted">Moneda</label>
            <Input defaultValue="USD" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink-muted">Impuesto (%)</label>
            <Input defaultValue="0" />
          </div>
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="font-display font-semibold">Logo</h2>
        <div className="h-24 rounded-xl border border-dashed border-surface-border flex items-center justify-center text-sm text-ink-muted">
          Arrastra el logo oficial aquí para agregarlo
        </div>
      </div>

      <div className="flex justify-end">
        <Button>Guardar cambios</Button>
      </div>
    </div>
  );
}

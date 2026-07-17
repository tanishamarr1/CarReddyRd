import { FileSpreadsheet, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

const reportes = [
  { title: "Inventario completo", desc: "Todos los vehículos con estado, precio y especificaciones." },
  { title: "Ventas del período", desc: "Historial de ventas con utilidad calculada." },
  { title: "Base de clientes", desc: "Listado de clientes con historial de compras." },
];

export default function Reportes() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {reportes.map((r) => (
        <div key={r.title} className="card p-6 flex flex-col">
          <div className="h-10 w-10 rounded-lg bg-magenta/10 flex items-center justify-center mb-4">
            <FileText className="h-5 w-5 text-magenta" />
          </div>
          <h3 className="font-display font-semibold">{r.title}</h3>
          <p className="text-sm text-ink-muted mt-1 flex-1">{r.desc}</p>
          <div className="flex gap-2 mt-5">
            <Button variant="secondary" size="sm" className="flex-1">
              <FileText className="h-3.5 w-3.5" />
              PDF
            </Button>
            <Button variant="secondary" size="sm" className="flex-1">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Excel
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

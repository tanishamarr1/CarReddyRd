export type EstadoVehiculo = "disponible" | "reservado" | "vendido";

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  version: string;
  anio: number;
  vin: string;
  color: string;
  precioCompra: number;
  precioVenta: number;
  estado: EstadoVehiculo;
  motor: string;
  cilindraje: string;
  combustible: string;
  transmision: string;
  traccion: string;
  puertas: number;
  pasajeros: number;
  millaje: number;
  fechaEntrada: string;
  procedencia: string;
  ubicacion: string;
  observaciones?: string;
  fotoPrincipal: string;
  fotos: string[];
}

export interface Gasto {
  id: string;
  vehiculoId: string;
  categoria:
    | "Transporte"
    | "Reparaciones"
    | "Pintura"
    | "Mecánica"
    | "Lavado"
    | "Comisión"
    | "Otros";
  monto: number;
  fecha: string;
  descripcion?: string;
}

export interface Cliente {
  id: string;
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  documento: string;
}

export interface Venta {
  id: string;
  clienteId: string;
  vehiculoId: string;
  precioFinal: number;
  fecha: string;
  metodoPago: string;
  observaciones?: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  rol: "administrador" | "empleado";
}

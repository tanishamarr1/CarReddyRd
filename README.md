# CarReddyRD

Panel de gestión de inventario para CarReddyRD (Santo Domingo Norte). Conectado a tu proyecto real de Supabase, con login obligatorio y las fotos reales del inventario.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:5173 — te va a pedir login (ya no entra directo).

## Login

La app usa **Supabase Auth** (no la tabla `usuarios` con JWT propio que se planteó antes — es más simple y ya viene incluido en tu proyecto de Supabase). Para que Tanisha, Daniel y Empleado puedan entrar:

1. Corre `carreddyrd_schema.sql` completo en el **SQL Editor** de tu proyecto Supabase (crea las tablas, la vista de rentabilidad, y el trigger que asigna un perfil a cada usuario nuevo).
2. Ve a **Authentication → Users → Add user** y crea los 3 usuarios (marca "Auto Confirm User"):
   - tanisha@carreddyrd.com / 12345
   - daniel@carreddyrd.com / 12345
   - empleado@carreddyrd.com / 12345
3. Corre las 3 sentencias `update perfiles ...` que están al final del `.sql` para dejar a Tanisha y Daniel como administradores.

## .env

Ya está completo con tu URL y anon key reales (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). El anon key es seguro de exponer en el frontend — Supabase lo protege con las políticas de Row Level Security que ya vienen en el schema.

Faltan por completar cuando conectes Cloudinary:
```
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

## Qué cambió en este rediseño

- **Identidad real de marca**: se sacó el logo y la paleta (magenta → naranja → ámbar sobre negro) directamente de tu cuenta de Instagram @car_reddy_rd, en vez de un dorado genérico.
- **Layout distinto**: se eliminó el sidebar izquierdo típico de panel administrativo. Ahora es un header fijo con el aro de marca, buscador y navegación horizontal tipo "piso de exhibición", con el gradiente marcando la pestaña activa.
- **Fotos reales**: las 8 tarjetas de vehículos usan fotos reales de tu showroom (Mercedes CLA45, Kia Sportage, Mitsubishi Outlander, Silverado, 2 Honda CR-V, Range Rover Sport, Ford Bronco), recortadas de las publicaciones que enviaste. Están en `public/vehicles/`.
- **Login real y obligatorio**: ya no entra directo al dashboard. `src/hooks/useAuth.tsx` maneja la sesión de Supabase y `ProtectedRoute` bloquea toda la app hasta iniciar sesión.

## Todavía pendiente

- Formularios de creación/edición (vehículo, cliente, venta, gasto).
- Subida de fotos a Cloudinary con arrastrar y soltar.
- Conectar las páginas (`Dashboard`, `Inventario`, etc.) a Supabase en vez de `src/lib/mockData.ts` — la estructura de datos ya es idéntica a las tablas SQL, así que es un intercambio directo.
- Roles: ahora mismo el rol se lee (`perfiles.rol`) pero no restringe todavía ninguna acción; toca decidir qué puede hacer un "empleado" que un "administrador" no.

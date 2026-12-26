# Lógica de Negocio — PrestamosYA (SaaS Multi-Tenant)

## 1. Modelo Multi-Tenant y Roles

- **`super_admin` (esta Web):**
  - **Escritura permitida únicamente en Gestión de Admins (`/admins`):** crear cuenta `admin` (`name`, `username`, contraseña inicial), editar `name`/`username`, activar/desactivar (`isActive`) y resetear contraseña.
  - Al desactivar un `admin`, el backend debe bloquear su acceso móvil (`401`/`403`) y desvincular su token Push.
  - **Todo lo demás es 100% Solo Lectura:** El Superadmin **nunca** crea clientes, otorga préstamos, cobra cuotas, modifica garantías ni altera reglas del negocio.
- **`admin` (App Móvil `prestamosya-mobile`):**
  - Cada `admin` representa un negocio/tenant independiente (`businessName`) con su propia cartera, clientes, préstamos, cobros y `BusinessConfig`.

---

## 2. Reglas Bimonetarias y Zona Horaria (`lib/format.ts`)

- **Monedas soportadas:** `BOB` (Bolivianos) y `USD` (Dólares).
- **Regla de oro:** **Nunca mezclar ni sumar `BOB` con `USD` en un mismo total.** Siempre se muestran en bloques o líneas separadas.
- **Formato exacto (paridad móvil):**
  - `BOB` → `Bs.- 1.500` (separador de miles con punto, decimales solo si existen).
  - `USD` → `$us 250`
- **Zona horaria:** Todas las fechas y horas se formatean explícitamente con `timeZone: "America/La_Paz"` (`UTC-4` Bolivia) usando `Intl.DateTimeFormat("es-BO", ...)` para evitar errores de hidratación entre servidor y cliente.

---

## 3. Buscador Global de Riesgo Crediticio (`lib/client-risk.ts`)

- Permite a los socios consultar en el **Inicio Global (`/`)** si un solicitante nuevo ya opera con otro `admin` de la red.
- **Criterios de búsqueda:** Carnet de Identidad (`CI`), `NIT`, número de celular o nombre (normalizando espacios, guiones y `+`).
- **Clasificación de riesgo:**
  - `HIGH` (**Riesgo Alto**): tiene al menos un registro en estado `DELINQUENT` (mora activa) con otro prestamista.
  - `MEDIUM` (**Riesgo Moderado**): tiene créditos activos simultáneos en más de 1 prestamista.
  - `LOW`: registrado en 1 prestamista sin mora actual.
  - `NONE`: sin coincidencias en la red.

---

## 4. Reglas de los Módulos del Inspector 360°

1. **Inicio / Cartera (`/inspector/[adminId]`):** Capital en calle `BOB` y `USD` (mostrar `USD` solo si `> 0`), resumen de clientes (`CURRENT`, `DELINQUENT`, `NO_LOAN`) y Top Cuotas en Mora sin botones de cobro.
2. **Resumen Mensual (`/inspector/[adminId]/summary`):** Desglose de intereses cobrados (ganancia real) vs capital recuperado, rendimiento de cobranza, balance neto, foto de cartera al día de hoy, gráfica histórica de 6 meses y exportación a PDF mensual.
3. **Cobros del Día (`/inspector/[adminId]/collections`):** Selector de fecha libre (no limitado a 11 días como en móvil), progreso bimonetario del día y 3 pestañas: *Por Cobrar* (`PENDING`/`PARTIAL`), *Ya Cobrados* (`PAID`, indicando `Efectivo` o `Transferencia QR`) y *Vencidos* (`OVERDUE` con días de atraso).
4. **Clientes, Garantías y Mapa (`/inspector/[adminId]/clients`):** Directorio filtrable, mapa real en Cochabamba con pines por estado, foto de perfil ampliable y perfil 360° con 3 pestañas: *Créditos*, *Garantías* (`VEHICLE`, `REAL_ESTATE`, `FURNITURE`, `OTHER` con foto ampliable) y *Ubicación*.
5. **Préstamos y Auditoría (`/inspector/[adminId]/loans`):** Filtros por estado y moneda, cronograma completo de cuotas e historial de pagos **incluyendo pagos anulados (`voided: true`, `voidedAt`, `voidReason`)** para trazabilidad de auditoría.
6. **Reglas del Negocio (`/inspector/[adminId]/config`):** Vista informativa de `businessName`, `primaryCurrency`, `exchangeRate`, `defaultInterestRate`, `defaultPeriodType` y `graceDays` (días de gracia antes de pasar a mora).

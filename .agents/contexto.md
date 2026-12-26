# Contexto General — PrestamosYA Web Superadmin

> **Estado actual:** Prototipo / Beta visual navegable con datos simulados (`lib/mock-data.ts`), listo para conectar posteriormente a la API REST mediante `fetch` nativo + TanStack React Query.

---

## 1. Propósito del Proyecto

Interfaz web **Superadmin** para la plataforma SaaS Multi-Tenant **PrestamosYA**, diseñada para mantener paridad visual y de reglas de negocio con la aplicación móvil `prestamosya-mobile` (Bolivia).

El sistema permite al rol **`super_admin`**:
1. **Administrar cuentas de prestamistas (`admin`)**: alta, edición, activación/desactivación y reseteo de contraseñas.
2. **Evaluar riesgo crediticio en toda la red**: buscar solicitantes por Carnet (`CI`), `NIT` o celular para detectar si ya tienen créditos o mora con otros prestamistas.
3. **Inspeccionar cualquier negocio en modo 100% solo lectura (Inspector 360°)**: visualizar exactamente la operación de cada `admin` (cartera, resumen mensual, cobros por fecha, clientes, garantías, mapa en Cochabamba, préstamos, cronogramas, pagos anulados y configuración).

---

## 2. Stack Tecnológico Verificado (`package.json`)

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components habilitado)
- **UI Library:** React `19.3.1` + TypeScript `^5`
- **Estilos:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack` `4.3.3`) + `tw-animate-css`
- **Componentes UI:** `shadcn/ui` (estilo `base-nova`, `@base-ui/react`, `lucide-react` `1.96.0`)
- **Estado de servidor (preparado):** `@tanstack/react-query` `5.108.9`
- **Tablas (preparado):** `@tanstack/react-table` `9.3.8`
- **Validación (preparado):** `zod` `4.6.7`
- **Mapas:** `leaflet` `1.9.4` + `@types/leaflet` `1.9.23` (y `react-leaflet` `5.0.0`, usando `L.map` directo por compatibilidad con React 19 Strict Mode)
- **Cliente HTTP elegido:** `fetch` nativo (sin Axios)
- **Gestor de paquetes:** `pnpm@12.23.0`

---

## 3. Estructura de Directorios

```text
app/
  globals.css                          # Paleta PrestamosYA y tokens Tailwind v4
  layout.tsx                           # RootLayout (lang="es", fuentes Geist)
  page.tsx                             # Nivel 1: Inicio Global + Buscador de Riesgo
  login/page.tsx                       # Vista Login Superadmin
  admins/page.tsx                      # Nivel 1: Gestión de Admins (escritura)
  reports/page.tsx                     # Nivel 1: Comparativas entre negocios
  inspector/[adminId]/
    layout.tsx                         # Límite <Suspense> para Cache Components
    page.tsx                           # Nivel 2: Inicio / Cartera del Admin
    summary/page.tsx                   # Nivel 2: Resumen Financiero + PDF
    collections/page.tsx               # Nivel 2: Cobros y Mora por Fecha
    clients/page.tsx                   # Nivel 2: Clientes, Garantías y Mapa
    loans/page.tsx                     # Nivel 2: Préstamos, Cuotas y Pagos
    config/page.tsx                    # Nivel 2: Reglas del Negocio (solo lectura)
components/
  global-shell.tsx                     # Sidebar + Header de Nivel 1
  inspector-shell.tsx                  # Barra fija + Sub-navegación de Nivel 2
  global-client-search.tsx             # Buscador Global de Riesgo (CI/NIT/Celular)
  portfolio-leaflet-map.tsx            # Mapa real Leaflet centrado en Cochabamba
  page-header.tsx                      # Cabecera estándar reutilizable
  theme-toggle.tsx                     # Selector Light/Dark con useSyncExternalStore
  admins/admin-dialogs.tsx             # Diálogos CRUD de Administradores
  inspector/                           # Islas cliente interactivas del Inspector
    clients-view.tsx
    collections-view.tsx
    loans-view.tsx
    summary-view.tsx
  ui/                                  # Primitivos shadcn/ui (base-nova)
lib/
  format.ts                            # Formateo bimonetario (Bs.- / $us) y UTC-4
  mock-data.ts                         # Datos simulados de tenants, clientes, préstamos
  client-risk.ts                       # Motor puro de búsqueda y riesgo cross-tenant
  status-styles.ts                     # Mapas centralizados de etiquetas en español
  utils.ts                             # Utilidades shadcn
```

---

## 4. Documentación Complementaria en `.agents/`

- [arquitectura.md](./arquitectura.md): Límites Server/Client, SOLID, Next.js 16 y Leaflet.
- [logica-de-negocio.md](./logica-de-negocio.md): Reglas SaaS multi-tenant, bimoneda, riesgo y solo lectura.
- [estilos-y-ux.md](./estilos-y-ux.md): Paleta PrestamosYA, Dark Mode, español total y accesibilidad para adultos mayores.

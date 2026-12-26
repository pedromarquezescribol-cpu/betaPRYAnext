# Arquitectura Técnica — PrestamosYA Web Superadmin

## 1. Principios de Diseño (SOLID + Next.js 16)

1. **Separación Server Components vs. Client Components:**
   - Las páginas (`app/**/page.tsx`) son **Server Components** siempre que sea posible (`app/page.tsx`, `app/login/page.tsx`, `app/inspector/[adminId]/page.tsx`, `summary/page.tsx`, `collections/page.tsx`, `clients/page.tsx`, `loans/page.tsx`, `config/page.tsx`).
   - En Next.js 16, `params` en `PageProps<"...">` es una `Promise` y debe resolverse con `await params` en el Server Component antes de validar `notFound()`.
   - Solo los fragmentos con estado local, eventos o APIs del navegador llevan `"use client"` (islas en `components/`).

2. **Cache Components en Next.js 16 (`<Suspense>`):**
   - El proyecto tiene `Cache Components` habilitado. Las rutas dinámicas bajo `/inspector/[adminId]/*` están envueltas en un límite `<Suspense>` en `app/inspector/[adminId]/layout.tsx` para permitir el prerenderizado parcial (`Partial Prerender`) sin bloquear el build.

3. **Principio de Responsabilidad Única (SRP) y Open/Closed (OCP):**
   - `lib/format.ts`: Única fuente de verdad para formato monetario (`BOB` / `USD`) y fechas en zona horaria Bolivia (`America/La_Paz`).
   - `lib/client-risk.ts`: Lógica pura de normalización y cálculo de riesgo crediticio cross-tenant.
   - `lib/status-styles.ts`: Diccionarios centralizados de etiquetas y estilos de estado (`CLIENT_STATUS_CONFIG`, `LOAN_STATUS_LABEL`, `GUARANTEE_TYPE_LABEL`, `GUARANTEE_STATUS_LABEL`, `INSTALLMENT_STATUS_LABEL`, `COLLECTION_STATUS_LABEL`), evitando condicionales repetidos en componentes.
   - `components/page-header.tsx` y `components/admins/admin-dialogs.tsx`: Componentes extraídos para evitar duplicación y mantener páginas concisas.

---

## 2. Mapa Leaflet en React 19 + Next.js 16

- **Archivo:** `components/portfolio-leaflet-map.tsx` (`"use client"`).
- **Carga dinámica:** Importado con `next/dynamic(..., { ssr: false })` desde `components/inspector/clients-view.tsx` para evitar acceso a `window` en SSR.
- **Manejo de React 19 Strict Mode:** En lugar de `<MapContainer>` de `react-leaflet` (que en React 19 Strict Mode sufre una condición de carrera en doble montaje provocando `Cannot read properties of undefined (reading 'appendChild')`), se instancia `L.map(containerRef.current, ...)` directamente en `useEffect` con limpieza explícita (`map.remove()`) en el `return` del efecto.
- **Marcadores:** Se usan `L.divIcon` con círculos coloreados por estado (`#10b981` Al día, `#d9383a` En mora, `#94a3b8` Sin préstamo) para no depender de assets PNG estáticos de Leaflet.

---

## 3. Notas de Compatibilidad de Librerías

- **`@base-ui/react` (`shadcn` `base-nova`):** El componente `Select` pasa `(value: string | null)` en `onValueChange`, por lo que siempre debe validarse `v && setState(v)`.
- **React 19 ESLint (`react-hooks/set-state-in-effect` y `react-hooks/refs`):**
  - No llamar `setState` síncrono dentro de `useEffect` (ver `components/theme-toggle.tsx`, que usa `React.useSyncExternalStore`).
  - No leer/escribir `ref.current` durante el render (actualizar refs de callbacks dentro de `useEffect`).
- **Cliente HTTP futuro:** Usar `fetch` nativo (sin `axios`) combinado con `@tanstack/react-query` en el cliente cuando se conecte el backend.

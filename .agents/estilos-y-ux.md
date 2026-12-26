# Identidad Visual, Estilos y Criterios UX/UI — PrestamosYA

## 1. Paleta Oficial PrestamosYA (`app/globals.css`)

Definida con Tailwind CSS v4 (`@theme inline`) y soporte completo de **Modo Claro** y **Modo Oscuro** (`.dark` mediante `ThemeToggle`):

- **Celeste Marca (`--color-brand-sky`):** `#6DB6EF`
- **Azul Marca (`--color-brand-blue`):** `#2368A3` (color primario en modo claro)
- **Verde Lima Marca (`--color-brand-lime`):** `#C5DB70` (acentos positivos, cuentas activas, beneficio neto)
- **Fondo Claro (`--color-brand-cream`):** `#FDFDFB` (`--background` en `:root`)
- **Dark Mode (`.dark`):** Fondo `#0B131D`, tarjetas `#111C2A`, primario `#6DB6EF` con texto `#08131F`.

---

## 2. Regla de Idioma en la Interfaz

- **Código:** Identificadores, tipos, archivos y símbolos en **inglés**.
- **Interfaz de usuario (UI):** **100% en español** (adaptado a Bolivia). Nunca mostrar enums crudos en inglés (`CURRENT`, `DELINQUENT`, `OVERDUE`, `voided`, `AVAILABLE`) directamente al usuario; siempre traducirlos mediante los diccionarios de `lib/status-styles.ts`.

---

## 3. Criterios UX/UI para Adultos Mayores y Baja Experiencia Digital

El sistema está diseñado para minimizar la carga cognitiva y prevenir errores:

1. **Áreas clicables amplias:** Botones principales e inputs con altura `h-11` (`44px`) o `h-12` (`48px`), enlaces de navegación `min-h-11` / `min-h-12`.
2. **Botones siempre con texto explícito + icono:** Evitar botones de acción críticos que sean únicamente un icono pequeño; usar etiquetas directas (`Ver Reportes`, `Editar`, `Contraseña`).
3. **Tipografía legible:** Textos de entrada y contenido principal en `text-base` (`16px`) o `text-sm` (`14px`), evitando `text-xs` en cifras financieras o acciones importantes.
4. **Doble codificación (color + icono + texto):** Nunca depender solo del color verde/rojo; acompañar con símbolos y texto (`✓ Activo`, `✕ Desactivado`, `⚠ 24.0%`).
5. **Navegación segura en Inspector 360°:** Barra superior fija con botón prominente `Volver a Administradores` y aviso claro `Solo lectura (no modifica datos)`.

export type Currency = "BOB" | "USD";

const BOLIVIA_TZ = "America/La_Paz";

/**
 * Formatea montos siguiendo las reglas de prestamosya-mobile:
 * - BOB: "Bs.- 1.500"
 * - USD: "$us 250"
 */
export function formatCurrency(amount: number, currency: Currency = "BOB"): string {
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  const formatted = new Intl.NumberFormat("es-BO", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return currency === "USD" ? `$us ${formatted}` : `Bs.- ${formatted}`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatDateBO(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("es-BO", {
    timeZone: BOLIVIA_TZ,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDateTimeBO(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("es-BO", {
    timeZone: BOLIVIA_TZ,
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

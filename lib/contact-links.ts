/**
 * Normaliza un número telefónico boliviano para enlaces tel: y wa.me/.
 */
function cleanDigits(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

export function buildTelUrl(phone: string): string {
  const digits = cleanDigits(phone);
  if (!digits) return "#";
  return digits.startsWith("591") ? `tel:+${digits}` : `tel:+591${digits}`;
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = cleanDigits(phone);
  const fullNumber = digits.startsWith("591") ? digits : `591${digits}`;
  const base = `https://wa.me/${fullNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

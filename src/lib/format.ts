const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function formatNaira(price: number | "on-request"): string {
  if (price === "on-request") return "Price on Request";
  return nairaFormatter.format(price);
}

/**
 * Formats an ISO date string (YYYY-MM-DD) as DD/MM/YYYY without calling
 * `new Date()` in Server Components (Next.js 16 cacheComponents safe).
 */
export function formatLocalDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate.trim());
  if (!match) return isoDate;
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

export function formatNigeriaPhoneTel(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+234")) return digits;
  if (digits.startsWith("234")) return `+${digits}`;
  if (digits.startsWith("0")) return `+234${digits.slice(1)}`;
  return digits;
}

export function formatNigeriaPhoneDisplay(raw: string): string {
  const normalized = formatNigeriaPhoneTel(raw);
  const match = /^\+234(\d{3})(\d{3})(\d{4})$/.exec(normalized);
  if (!match) return raw;
  return `+234 ${match[1]} ${match[2]} ${match[3]}`;
}

export function currency(value: number, compact = true) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 0,
  }).format(value);
}

export function number(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function date(value: string | Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function daysUntil(value: string | Date) {
  const today = new Date("2026-06-18T12:00:00-05:00");
  const target = new Date(value);
  return Math.ceil((target.getTime() - today.getTime()) / 86_400_000);
}

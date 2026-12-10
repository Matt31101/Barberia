const LOCALE = "es-UY";
const TIME_ZONE = "America/Montevideo";

const priceFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "UYU",
  maximumFractionDigits: 0,
});

const longDateFormatter = new Intl.DateTimeFormat(LOCALE, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const shortDateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  timeZone: TIME_ZONE,
});

const timeFormatter = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: TIME_ZONE,
});

const dateTimeFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: TIME_ZONE,
});

function toDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function pad(number) {
  return String(number).padStart(2, '0');
}

/** Precio en pesos uruguayos, sin decimales. Ej.: 1200 → "$ 1.200". */
export function formatPrice(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  return priceFormatter.format(amount);
}

export const formatPriceUYU = formatPrice;

/** 45 → "45 min"; 75 → "1 h 15 min"; 60 → "1 h". */
export function formatDuration(minutes) {
  const total = Number(minutes);
  if (!Number.isFinite(total) || total <= 0) return "—";
  const hours = Math.floor(total / 60);
  const rest = Math.round(total % 60);
  if (hours && rest) return `${hours} h ${rest} min`;
  if (hours) return `${hours} h`;
  return `${rest} min`;
}

/** "jueves 10 de diciembre de 2026" (capitalizado). */
export function formatDateLong(value) {
  const date = toDate(value);
  if (!date) return "—";
  return capitalize(longDateFormatter.format(date));
}

/** "10 dic". */
export function formatDateShort(value) {
  const date = toDate(value);
  if (!date) return "—";
  return shortDateFormatter.format(date).replace(/\./g, "").replace(/\s+/g, " ");
}

/** "11:30" en hora de Montevideo. */
export function formatTime(value) {
  const date = toDate(value);
  if (!date) return "—";
  return timeFormatter.format(date).replace(/\s/g, "");
}

/** "10 dic, 11:30". */
export function formatDateTime(value) {
  const date = toDate(value);
  if (!date) return "—";
  return dateTimeFormatter
    .format(date)
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .replace(",", ",");
}

/** Valor compatible con <input type="datetime-local">. */
export function toDateTimeLocalValue(value) {
  const date = toDate(value) || new Date();
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join("-") + `T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Fecha mínima aceptada para una solicitud: ahora + 30 minutos. */
export function minBookingValue(now = new Date()) {
  return toDateTimeLocalValue(new Date(now.getTime() + 30 * 60 * 1000));
}

/** Fecha máxima aceptada: 120 días. */
export function maxBookingValue(now = new Date()) {
  const max = new Date(now.getTime() + 120 * 24 * 60 * 60 * 1000);
  return toDateTimeLocalValue(max);
}

export function formatCount(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

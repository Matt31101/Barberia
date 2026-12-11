const NAME_MIN = 2;
const NAME_MAX = 120;
const PHONE_MIN = 6;
const PHONE_MAX = 25;
const BOOKING_MESSAGE_MAX = 600;
const INQUIRY_MESSAGE_MIN = 5;
const INQUIRY_MESSAGE_MAX = 1000;
const MIN_ADVANCE_MS = 30 * 60 * 1000;
const MAX_DAYS = 120;

export const PHONE_PATTERN = /^[+0-9 ()-]+$/;
export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const FIELD_ORDER = [
  "customer_name",
  "phone",
  "email",
  "service_id",
  "barber_id",
  "preferred_at",
  "message",
];

/** Trim simple: convierte no-strings en cadena vacía. */
export function trim(value) {
  return typeof value === "string" ? value.trim() : "";
}

/** Colapsa espacios repetidos del teléfono sin quitar +, paréntesis ni guiones. */
export function normalizePhone(value) {
  return trim(value).replace(/\s+/g, " ");
}

function checkName(value, errors) {
  const name = trim(value);
  if (name.length < NAME_MIN) {
    errors.customer_name = "Escribí tu nombre (al menos 2 letras).";
  } else if (name.length > NAME_MAX) {
    errors.customer_name = "El nombre no puede superar los 120 caracteres.";
  }
}

function checkPhone(value, errors) {
  const phone = normalizePhone(value);
  if (!phone) {
    errors.phone = "Necesitamos un teléfono para contactarte.";
    return;
  }
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Usá solo números, espacios, +, paréntesis o guiones.";
  } else if (phone.length < PHONE_MIN) {
    errors.phone = "El teléfono parece incompleto.";
  } else if (phone.length > PHONE_MAX) {
    errors.phone = "El teléfono es demasiado largo.";
  }
}

function checkEmail(value, errors) {
  const email = trim(value);
  if (!email) return;
  if (email.length < 5 || email.length > 160) {
    errors.email = "Revisá el largo del email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Ese email no parece válido.";
  }
}

export function checkPreferredAt(value, now = new Date()) {
  if (!trim(value)) return "Elegí el día y la hora que preferís.";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Esa fecha y hora no son válidas.";

  const minimum = now.getTime() + MIN_ADVANCE_MS;
  if (date.getTime() < minimum) {
    return "El turno tiene que ser al menos 30 minutos después de ahora.";
  }

  const maximum = now.getTime() + MAX_DAYS * 24 * 60 * 60 * 1000;
  if (date.getTime() > maximum) {
    return "Solo tomamos solicitudes hasta 120 días adelante.";
  }

  return null;
}

/**
 * Valida una solicitud de turno.
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateBooking(values = {}, now = new Date()) {
  const errors = {};

  checkName(values.customer_name, errors);
  checkPhone(values.phone, errors);
  checkEmail(values.email, errors);

  if (!trim(values.service_id)) {
    errors.service_id = "Elegí un servicio.";
  }

  const dateError = checkPreferredAt(values.preferred_at, now);
  if (dateError) errors.preferred_at = dateError;

  const message = trim(values.message);
  if (message.length > BOOKING_MESSAGE_MAX) {
    errors.message = "El mensaje no puede superar los 600 caracteres.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Valida una consulta desde la página de contacto.
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateInquiry(values = {}) {
  const errors = {};

  checkName(values.customer_name, errors);
  checkPhone(values.phone, errors);
  checkEmail(values.email, errors);

  const message = trim(values.message);
  if (message.length < INQUIRY_MESSAGE_MIN) {
    errors.message = "Contanos un poco más (al menos 5 caracteres).";
  } else if (message.length > INQUIRY_MESSAGE_MAX) {
    errors.message = "El mensaje no puede superar los 1000 caracteres.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/** Devuelve la primera clave de error según el orden visual del formulario. */
export function firstErrorField(errors, order = FIELD_ORDER) {
  return order.find((field) => errors[field]) ?? null;
}

/* ------------------------------------------------------------------ *
 * Admin: login y catálogo
 * ------------------------------------------------------------------ */

export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const SERVICE_CATEGORY_OPTIONS = [
  { value: "corte", label: "Corte" },
  { value: "barba", label: "Barba" },
  { value: "combo", label: "Corte y barba" },
  { value: "nino", label: "Niños" },
];

const SERVICE_CATEGORY_VALUES = SERVICE_CATEGORY_OPTIONS.map((item) => item.value);

export const SERVICE_FIELD_ORDER = [
  "name",
  "slug",
  "category",
  "price_uyu",
  "duration_min",
  "sort_order",
  "description",
  "image_url",
];

export const BARBER_FIELD_ORDER = [
  "name",
  "slug",
  "specialty",
  "sort_order",
  "bio",
  "photo_url",
];

function checkShortName(value, errors) {
  const name = trim(value);
  if (name.length < 2) {
    errors.name = "Escribí un nombre de al menos 2 letras.";
  } else if (name.length > 80) {
    errors.name = "El nombre no puede superar los 80 caracteres.";
  }
}

function checkSlug(value, errors) {
  const slug = trim(value);
  if (!slug) {
    errors.slug = "El slug es obligatorio.";
  } else if (slug.length > 80) {
    errors.slug = "El slug no puede superar los 80 caracteres.";
  } else if (!SLUG_PATTERN.test(slug)) {
    errors.slug = "Usá minúsculas, números y guiones (por ejemplo: corte-barba).";
  }
}

function checkIntegerField(value, errors, field, { min, max, label }) {
  const raw = trim(String(value ?? ""));
  if (!raw) {
    errors[field] = `Indicá ${label}.`;
    return;
  }
  const number = Number(raw);
  if (!Number.isInteger(number) || number < min || number > max) {
    errors[field] = `${label} debe estar entre ${min} y ${max}.`;
  }
}

function checkOptionalUrl(value, errors, field, label) {
  const url = trim(value);
  if (!url) return;
  const isRelative = url.startsWith("/");
  const isAbsolute = /^https?:\/\//i.test(url);
  if (!isRelative && !isAbsolute) {
    errors[field] = `${label} tiene que empezar con / o con http(s)://.`;
  }
}

export function validateService(values = {}) {
  const errors = {};

  checkShortName(values.name, errors);
  checkSlug(values.slug, errors);

  if (!SERVICE_CATEGORY_VALUES.includes(values.category)) {
    errors.category = "Elegí una categoría.";
  }

  checkIntegerField(values.price_uyu, errors, "price_uyu", {
    min: 0,
    max: 100000,
    label: "el precio en pesos",
  });

  checkIntegerField(values.duration_min, errors, "duration_min", {
    min: 15,
    max: 240,
    label: "la duración",
  });

  checkIntegerField(values.sort_order || "0", errors, "sort_order", {
    min: 0,
    max: 9999,
    label: "el orden",
  });

  if (trim(values.description).length > 500) {
    errors.description = "La descripción no puede superar los 500 caracteres.";
  }

  checkOptionalUrl(values.image_url, errors, "image_url", "La imagen");

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateBarber(values = {}) {
  const errors = {};

  checkShortName(values.name, errors);
  checkSlug(values.slug, errors);

  if (trim(values.specialty).length > 120) {
    errors.specialty = "La especialidad no puede superar los 120 caracteres.";
  }

  if (trim(values.bio).length > 600) {
    errors.bio = "La biografía no puede superar los 600 caracteres.";
  }

  checkIntegerField(values.sort_order || "0", errors, "sort_order", {
    min: 0,
    max: 9999,
    label: "el orden",
  });

  checkOptionalUrl(values.photo_url, errors, "photo_url", "La foto");

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateLogin(values = {}) {
  const errors = {};
  const email = trim(values.email);

  if (!email) {
    errors.email = "Escribí tu email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Ese email no parece válido.";
  }

  if (!values.password) {
    errors.password = "Escribí tu contraseña.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

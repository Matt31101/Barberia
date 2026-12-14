import { supabase } from "./supabaseClient";
import { normalizePhone, trim } from "./validation";

/**
 * Código de referencia visual para la confirmación. No es un id de base
 * ni confirma el turno: la reserva se coordina aparte.
 */
export function bookingReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let index = 0; index < 4; index += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `MB-${code}`;
}

function toPayload(values) {
  return {
    service_id: values.service_id || null,
    barber_id: values.barber_id || null,
    customer_name: trim(values.customer_name),
    phone: normalizePhone(values.phone),
    email: trim(values.email) || null,
    preferred_at: new Date(values.preferred_at).toISOString(),
    message: trim(values.message) || null,
    status: "nueva",
  };
}

/**
 * Inserta una solicitud de turno. No usa `.select()` a propósito:
 * `anon` solo tiene permiso de INSERT y pedir la fila fallaría.
 *
 * @returns {Promise<{ ok: boolean, demo: boolean, error: string | null }>}
 */
const OFFLINE_ERROR = /fetch|network|failed|enotfound|timeout|load failed/i;

export async function createBooking(values) {
  if (!supabase) {
    return { ok: false, demo: true, error: null };
  }

  try {
    const { error } = await supabase.from("bookings").insert(toPayload(values));

    if (error) {
      if (import.meta.env?.DEV) console.warn("[bookingsApi] insert:", error.message);
      // Si el backend no responde, la demo sigue funcionando por WhatsApp.
      if (OFFLINE_ERROR.test(error.message || "")) {
        return { ok: false, demo: true, error: null };
      }
      return { ok: false, demo: false, error: error.message };
    }

    return { ok: true, demo: false, error: null };
  } catch (error) {
    if (import.meta.env?.DEV) console.warn("[bookingsApi] insert:", error);
    return { ok: false, demo: true, error: null };
  }
}

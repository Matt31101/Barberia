import { supabase } from "./supabaseClient";
import { normalizePhone, trim } from "./validation";

function toPayload(values) {
  return {
    customer_name: trim(values.customer_name),
    phone: normalizePhone(values.phone),
    email: trim(values.email) || null,
    message: trim(values.message),
    status: "nueva",
  };
}

/**
 * Inserta una consulta. Sin `.select()` por los mismos grants mínimos
 * que las reservas: el público solo puede insertar.
 *
 * @returns {Promise<{ ok: boolean, demo: boolean, error: string | null }>}
 */
const OFFLINE_ERROR = /fetch|network|failed|enotfound|timeout|load failed/i;

export async function createInquiry(values) {
  if (!supabase) {
    return { ok: false, demo: true, error: null };
  }

  try {
    const { error } = await supabase.from("inquiries").insert(toPayload(values));

    if (error) {
      if (import.meta.env?.DEV) console.warn("[inquiriesApi] insert:", error.message);
      // Si el backend no responde, la demo sigue funcionando por WhatsApp.
      if (OFFLINE_ERROR.test(error.message || "")) {
        return { ok: false, demo: true, error: null };
      }
      return { ok: false, demo: false, error: error.message };
    }

    return { ok: true, demo: false, error: null };
  } catch (error) {
    if (import.meta.env?.DEV) console.warn("[inquiriesApi] insert:", error);
    return { ok: false, demo: true, error: null };
  }
}

import { supabase } from "./supabaseClient";
import { slugify } from "./slug";
import { trim } from "./validation";

const SERVICE_COLUMNS =
  "id,name,slug,description,duration_min,price_uyu,category,active,featured,image_url,sort_order";

const BARBER_COLUMNS =
  "id,name,slug,bio,specialty,photo_url,active,sort_order";

const BOOKING_COLUMNS =
  "id,customer_name,phone,email,preferred_at,message,status,created_at,service:services(name),barber:barbers(name)";

const INQUIRY_COLUMNS =
  "id,customer_name,phone,email,message,status,created_at";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

const NOT_CONFIGURED =
  "Supabase no está configurado. Completá VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local.";

function toMessage(error) {
  if (!error) return null;
  if (error.code === "23505") {
    return "Ya existe otro registro con ese slug. Probá con uno distinto.";
  }
  if (error.code === "42501") {
    return "No tenés permisos para esta acción. Si tu sesión venció, volvé a entrar.";
  }
  if (error.code === "23503") {
    return "El registro está en uso por una reserva. Ocultalo en vez de eliminarlo.";
  }
  if (/jwt|token/i.test(error.message ?? "")) {
    return "La sesión venció. Volvé a entrar para continuar.";
  }
  return error.message ?? "No pudimos completar la operación.";
}

function unavailable() {
  return { data: null, error: NOT_CONFIGURED };
}

/* ----------------------------- Servicios ----------------------------- */

export async function adminListServices() {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("services")
    .select(SERVICE_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });
  return { data: data ?? [], error: toMessage(error) };
}

function servicePayload(values) {
  return {
    name: trim(values.name),
    slug: trim(values.slug),
    description: trim(values.description),
    duration_min: Number(values.duration_min),
    price_uyu: Number(values.price_uyu),
    category: values.category,
    active: Boolean(values.active),
    featured: Boolean(values.featured),
    image_url: trim(values.image_url) || null,
    sort_order: Number(values.sort_order || 0),
  };
}

export async function adminSaveService(values, id = null) {
  if (!supabase) return unavailable();
  const payload = servicePayload(values);
  const query = id
    ? supabase.from("services").update(payload).eq("id", id)
    : supabase.from("services").insert(payload);
  const { data, error } = await query.select("id").single();
  return { data, error: toMessage(error) };
}

export async function adminSetServiceActive(id, active) {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("services")
    .update({ active })
    .eq("id", id)
    .select("id,active")
    .single();
  return { data, error: toMessage(error) };
}

export async function adminSetServiceFeatured(id, featured) {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("services")
    .update({ featured })
    .eq("id", id)
    .select("id,featured")
    .single();
  return { data, error: toMessage(error) };
}

export async function adminDeleteService(id) {
  if (!supabase) return unavailable();
  const { error } = await supabase.from("services").delete().eq("id", id);
  return { error: toMessage(error) };
}

/* ------------------------------ Barberos ------------------------------ */

export async function adminListBarbers() {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("barbers")
    .select(BARBER_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });
  return { data: data ?? [], error: toMessage(error) };
}

function barberPayload(values) {
  return {
    name: trim(values.name),
    slug: trim(values.slug),
    bio: trim(values.bio),
    specialty: trim(values.specialty),
    photo_url: trim(values.photo_url) || null,
    active: Boolean(values.active),
    sort_order: Number(values.sort_order || 0),
  };
}

export async function adminSaveBarber(values, id = null) {
  if (!supabase) return unavailable();
  const payload = barberPayload(values);
  const query = id
    ? supabase.from("barbers").update(payload).eq("id", id)
    : supabase.from("barbers").insert(payload);
  const { data, error } = await query.select("id").single();
  return { data, error: toMessage(error) };
}

export async function adminSetBarberActive(id, active) {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("barbers")
    .update({ active })
    .eq("id", id)
    .select("id,active")
    .single();
  return { data, error: toMessage(error) };
}

export async function adminDeleteBarber(id) {
  if (!supabase) return unavailable();
  const { error } = await supabase.from("barbers").delete().eq("id", id);
  return { error: toMessage(error) };
}

/* ----------------------- Reservas y consultas ----------------------- */

export async function adminListBookings() {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("bookings")
    .select(BOOKING_COLUMNS)
    .order("created_at", { ascending: false });
  return { data: data ?? [], error: toMessage(error) };
}

export async function adminSetBookingStatus(id, status) {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id)
    .select("id,status")
    .single();
  return { data, error: toMessage(error) };
}

export async function adminListInquiries() {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("inquiries")
    .select(INQUIRY_COLUMNS)
    .order("created_at", { ascending: false });
  return { data: data ?? [], error: toMessage(error) };
}

export async function adminSetInquiryStatus(id, status) {
  if (!supabase) return unavailable();
  const { data, error } = await supabase
    .from("inquiries")
    .update({ status })
    .eq("id", id)
    .select("id,status")
    .single();
  return { data, error: toMessage(error) };
}

/* -------------------------------- Imágenes -------------------------------- */

/**
 * Sube una imagen al bucket público. Valida tipo y tamaño antes de tocar la red.
 * @returns {Promise<{ url: string | null, error: string | null }>}
 */
export async function uploadImage({ file, folder, baseName = "" }) {
  if (!supabase) {
    return { url: null, error: NOT_CONFIGURED };
  }
  if (!file) {
    return { url: null, error: "Elegí un archivo." };
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      url: null,
      error: "Formato no permitido. Usá JPG, PNG, WebP o AVIF.",
    };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      url: null,
      error: "La imagen supera los 5 MB. Comprimila y volvé a intentar.",
    };
  }

  const extension = EXTENSIONS[file.type];
  const name = slugify(baseName) || "imagen";
  const path = `${folder}/${Date.now()}-${name}.${extension}`;

  const { error } = await supabase.storage
    .from("barberia-images")
    .upload(path, file, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return { url: null, error: toMessage(error) };
  }

  const { data } = supabase.storage.from("barberia-images").getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}

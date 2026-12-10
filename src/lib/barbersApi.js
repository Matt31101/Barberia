import { supabase } from "./supabaseClient";
import { fallbackBarbers } from "../data/fallbackContent";

const COLUMNS =
  "id,name,slug,specialty,bio,photo_url,active,sort_order,created_at";

function localBarbers(includeInactive) {
  return includeInactive
    ? fallbackBarbers
    : fallbackBarbers.filter((barber) => barber.active);
}

export async function listBarbers({ includeInactive = false } = {}) {
  if (!supabase) {
    return { data: localBarbers(includeInactive), source: "fallback", error: null };
  }

  let query = supabase
    .from("barbers")
    .select(COLUMNS)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (!includeInactive) query = query.eq("active", true);

  const { data, error } = await query;

  if (error) {
    if (import.meta.env?.DEV) console.warn("[barbersApi] fallback:", error.message);
    return { data: localBarbers(includeInactive), source: "fallback", error: error.message };
  }

  return { data: data ?? [], source: "supabase", error: null };
}

export async function getBarberBySlug(slug) {
  const { data, error } = await listBarbers();
  return {
    data: data.find((barber) => barber.slug === slug) ?? null,
    error,
  };
}

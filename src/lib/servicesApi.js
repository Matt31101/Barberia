import { supabase } from "./supabaseClient";
import { fallbackServices } from "../data/fallbackContent";

const COLUMNS =
  "id,name,slug,description,duration_min,price_uyu,category,active,featured,image_url,sort_order";

function localServices(includeInactive) {
  return includeInactive
    ? fallbackServices
    : fallbackServices.filter((service) => service.active);
}

export async function listServices({ includeInactive = false } = {}) {
  if (!supabase) {
    return { data: localServices(includeInactive), source: "fallback", error: null };
  }

  let query = supabase
    .from("services")
    .select(COLUMNS)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (!includeInactive) query = query.eq("active", true);

  const { data, error } = await query;

  if (error) {
    if (import.meta.env?.DEV) console.warn("[servicesApi] fallback:", error.message);
    return { data: localServices(includeInactive), source: "fallback", error: error.message };
  }

  return { data: data ?? [], source: "supabase", error: null };
}

export async function getServiceBySlug(slug) {
  const { data, error } = await listServices();
  return {
    data: data.find((service) => service.slug === slug) ?? null,
    error,
  };
}

export function categoryLabel(service) {
  const labels = {
    corte: "Corte",
    barba: "Barba",
    combo: "Corte y barba",
    nino: "Niños",
  };
  return labels[service.category] ?? "Servicio";
}

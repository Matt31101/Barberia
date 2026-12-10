import { useCallback, useEffect, useState } from "react";
import { listServices } from "./servicesApi";
import { listBarbers } from "./barbersApi";

/**
 * Carga catálogo público (servicios + barberos) con estado de carga,
 * error y reintento. Si Supabase falla, las APIs devuelven fallback.
 */
export function useCatalog() {
  const [state, setState] = useState({
    services: [],
    barbers: [],
    status: "loading",
    error: null,
    source: "fallback",
  });

  const load = useCallback(async (signal) => {
    setState((current) => ({ ...current, status: "loading", error: null }));

    const [servicesResult, barbersResult] = await Promise.all([
      listServices(),
      listBarbers(),
    ]);

    if (signal?.aborted) return;

    const error = servicesResult.error || barbersResult.error || null;

    setState({
      services: servicesResult.data,
      barbers: barbersResult.data,
      status: "ready",
      error,
      source:
        servicesResult.source === "supabase" || barbersResult.source === "supabase"
          ? "supabase"
          : "fallback",
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const reload = useCallback(() => load(), [load]);

  return { ...state, reload };
}

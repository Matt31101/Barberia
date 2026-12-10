import { existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

/**
 * Carga .env.local y .env sin dependencias extra.
 * Node 20.12+ incluye process.loadEnvFile.
 */
export function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    if (existsSync(file)) {
      try {
        process.loadEnvFile(file);
      } catch (error) {
        console.warn(`No se pudo leer ${file}: ${error.message}`);
      }
    }
  }
}

export function readConfig() {
  loadEnv();
  const url = process.env.VITE_SUPABASE_URL?.trim();
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY?.trim();
  return {
    url,
    anonKey,
    configured: Boolean(url && anonKey),
  };
}

export function skipIfUnconfigured(scriptName) {
  const config = readConfig();
  if (!config.configured) {
    console.log(
      `SKIP ${scriptName}: faltan VITE_SUPABASE_URL y/o VITE_SUPABASE_ANON_KEY en .env.local.`,
    );
    process.exit(0);
  }
  return config;
}

export function makeClient(config) {
  return createClient(config.url, config.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { "x-application-name": "mancebo-check" } },
  });
}

export function fail(message) {
  console.error(`FAIL ${message}`);
  process.exitCode = 1;
}

export function ok(message) {
  console.log(`OK   ${message}`);
}

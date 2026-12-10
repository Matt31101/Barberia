import { fail, makeClient, ok, skipIfUnconfigured } from "./_shared.mjs";

const NAME = "check-security";
const config = skipIfUnconfigured(NAME);
const supabase = makeClient(config);

const PERMISSION_CODES = new Set(["42501", "PGRST301"]);

/**
 * Un insert inválido a propósito sirve para distinguir permisos:
 * - 42501 / PGRST301 → anon no puede insertar (correcto).
 * - 23514 (check) → el insert llegó a la tabla (mal: hay grant y RLS laxo).
 * - sin error → el insert se guardó (peor).
 * El payload viola un check, así que nunca queda una fila guardada.
 */
async function expectNoInsert(label, table, payload) {
  const { error } = await supabase.from(table).insert(payload);
  if (!error) {
    fail(`${label}: anon pudo insertar en ${table}`);
    return;
  }
  if (PERMISSION_CODES.has(error.code)) {
    ok(`${label}: anon no puede escribir en ${table} (${error.code})`);
    return;
  }
  if (error.code === "23514") {
    fail(`${label}: anon tiene permiso de insert en ${table} (falló solo el check)`);
    return;
  }
  fail(`${label}: respuesta inesperada de ${table}: ${error.code ?? "?"} ${error.message}`);
}

async function expectNoRead(label, table) {
  const { data, error } = await supabase.from(table).select("id").limit(5);
  if (error) {
    if (PERMISSION_CODES.has(error.code)) {
      ok(`${label}: lectura de ${table} bloqueada (${error.code})`);
    } else {
      fail(`${label}: error inesperado leyendo ${table}: ${error.code ?? "?"} ${error.message}`);
    }
    return;
  }
  if (Array.isArray(data) && data.length === 0) {
    ok(`${label}: ${table} devuelve cero filas a anon`);
    return;
  }
  fail(`${label}: anon leyó ${data?.length ?? "?"} filas de ${table}`);
}

// 1 y 2 — anon no lee solicitudes.
await expectNoRead("solicitudes", "bookings");
await expectNoRead("solicitudes", "inquiries");

// 3 — anon no escribe catálogo.
await expectNoInsert("catálogo", "services", {
  name: "QA probe",
  slug: "qa-anon-probe",
  description: "",
  duration_min: 45,
  price_uyu: -1,
  category: "corte",
});

// 4 — tampoco barberos.
await expectNoInsert("catálogo", "barbers", {
  name: "",
  slug: "qa-anon-probe",
  bio: "",
  specialty: "",
});

// Positivo: el catálogo activo sí es público.
const { data: services, error: servicesError } = await supabase
  .from("services")
  .select("id")
  .eq("active", true)
  .limit(1);

if (servicesError) fail(`anon debería leer services activos: ${servicesError.message}`);
else if (services.length === 0) fail("services activos: la consulta pública devolvió cero filas");
else ok("services activos: lectura pública disponible");

const { data: barbers, error: barbersError } = await supabase
  .from("barbers")
  .select("id")
  .eq("active", true)
  .limit(1);

if (barbersError) fail(`anon debería leer barbers activos: ${barbersError.message}`);
else if (barbers.length === 0) fail("barbers activos: la consulta pública devolvió cero filas");
else ok("barbers activos: lectura pública disponible");

console.log(`\n${NAME}: RLS verificada con la anon key.`);

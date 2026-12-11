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

// 5 — anon sí puede crear una solicitud; el admin la lee y la borra.
// Requiere SUPABASE_ADMIN_EMAIL y SUPABASE_ADMIN_PASSWORD en .env.local.
const adminEmail = process.env.SUPABASE_ADMIN_EMAIL?.trim();
const adminPassword = process.env.SUPABASE_ADMIN_PASSWORD;

if (!adminEmail || !adminPassword) {
  console.log(
    "SKIP solicitudes: insert público (definí SUPABASE_ADMIN_EMAIL y SUPABASE_ADMIN_PASSWORD para verificarlo).",
  );
} else {
  const uniqueName = `QA check-security ${Date.now()}`;
  const { error: insertError } = await supabase.from("bookings").insert({
    customer_name: uniqueName,
    phone: "+598 99 000 000",
    email: null,
    message: null,
    preferred_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });

  if (insertError) {
    fail(
      `solicitudes: anon no pudo insertar una reserva válida (${insertError.code ?? "?"} ${insertError.message})`,
    );
  } else {
    ok("solicitudes: anon puede insertar una reserva válida");
  }

  const admin = makeClient(config);
  const { error: authError } = await admin.auth.signInWithPassword({
    email: adminEmail,
    password: adminPassword,
  });

  if (authError) {
    fail(`limpieza: no se pudo iniciar sesión como admin (${authError.message})`);
  } else {
    const { data: created, error: selectError } = await admin
      .from("bookings")
      .select("id, status")
      .eq("customer_name", uniqueName);

    if (selectError) {
      fail(`limpieza: no se pudo leer la reserva de prueba (${selectError.message})`);
    } else if (created.length !== 1) {
      fail(`limpieza: se esperaba una reserva de prueba y hay ${created.length}`);
    } else {
      if (created[0].status === "nueva") {
        ok("solicitudes: la reserva pública queda en estado nueva");
      } else {
        fail(`solicitudes: la reserva pública quedó en estado ${created[0].status}`);
      }

      const { error: deleteError } = await admin
        .from("bookings")
        .delete()
        .eq("id", created[0].id);

      if (deleteError) {
        fail(`limpieza: borrá a mano la reserva ${created[0].id} (${deleteError.message})`);
      } else {
        ok("solicitudes: reserva de prueba eliminada");
      }
    }
  }
}

console.log(`\n${NAME}: RLS verificada con la anon key.`);

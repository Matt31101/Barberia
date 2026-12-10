import { fail, makeClient, ok, skipIfUnconfigured } from "./_shared.mjs";

const NAME = "check-database";
const config = skipIfUnconfigured(NAME);
const supabase = makeClient(config);

const REQUIRED_SERVICE_COLUMNS = [
  "id",
  "name",
  "slug",
  "description",
  "duration_min",
  "price_uyu",
  "category",
  "active",
  "featured",
  "image_url",
  "sort_order",
  "created_at",
  "updated_at",
];

const REQUIRED_BARBER_COLUMNS = [
  "id",
  "name",
  "slug",
  "bio",
  "specialty",
  "photo_url",
  "active",
  "sort_order",
  "created_at",
  "updated_at",
];

const CATEGORIES = new Set(["corte", "barba", "combo", "nino"]);
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function checkRows(label, rows, columns) {
  if (!Array.isArray(rows)) {
    fail(`${label}: la respuesta no es una lista`);
    return;
  }
  ok(`${label}: ${rows.length} filas con las columnas requeridas`);

  if (rows.length < columns) {
    fail(`${label}: se esperaban al menos ${columns} filas, llegaron ${rows.length}`);
  }
}

const { data: services, error: servicesError } = await supabase
  .from("services")
  .select(REQUIRED_SERVICE_COLUMNS.join(","))
  .order("sort_order", { ascending: true });

if (servicesError) {
  fail(`services: ${servicesError.message}`);
} else {
  checkRows("services", services, 6);

  const badSlug = services.filter((row) => !SLUG.test(row.slug));
  const badCategory = services.filter((row) => !CATEGORIES.has(row.category));
  const badPrice = services.filter(
    (row) => !Number.isInteger(row.price_uyu) || row.price_uyu <= 0,
  );
  const badDuration = services.filter(
    (row) => !Number.isInteger(row.duration_min) || row.duration_min < 15,
  );
  const duplicateSlug = new Set(services.map((row) => row.slug)).size !== services.length;

  if (duplicateSlug) fail("services: hay slugs repetidos");
  else ok("services: slugs únicos");

  if (badSlug.length) fail(`services: slugs inválidos (${badSlug.map((r) => r.slug).join(", ")})`);
  else ok("services: todos los slugs cumplen el formato");

  if (badCategory.length) fail(`services: categorías inválidas (${badCategory.map((r) => r.slug).join(", ")})`);
  else ok("services: categorías dentro del catálogo permitido");

  if (badPrice.length) fail(`services: precios inválidos (${badPrice.map((r) => r.slug).join(", ")})`);
  else ok("services: precios en UYU mayores a cero");

  if (badDuration.length) fail(`services: duraciones inválidas (${badDuration.map((r) => r.slug).join(", ")})`);
  else ok("services: duraciones entre 15 y 240 minutos");
}

const { data: barbers, error: barbersError } = await supabase
  .from("barbers")
  .select(REQUIRED_BARBER_COLUMNS.join(","))
  .order("sort_order", { ascending: true });

if (barbersError) {
  fail(`barbers: ${barbersError.message}`);
} else {
  checkRows("barbers", barbers, 3);

  const badSlug = barbers.filter((row) => !SLUG.test(row.slug));
  const duplicateSlug = new Set(barbers.map((row) => row.slug)).size !== barbers.length;

  if (duplicateSlug) fail("barbers: hay slugs repetidos");
  else ok("barbers: slugs únicos");

  if (badSlug.length) fail(`barbers: slugs inválidos (${badSlug.map((r) => r.slug).join(", ")})`);
  else ok("barbers: todos los slugs cumplen el formato");
}

if (servicesError || barbersError) {
  console.error("\nRevisá docs/SUPABASE.md y supabase/seed.sql.");
} else {
  console.log(`\n${NAME}: esquema y catálogo verificados.`);
}

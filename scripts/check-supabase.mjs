import { fail, makeClient, ok, skipIfUnconfigured } from "./_shared.mjs";

const NAME = "check-supabase";
const config = skipIfUnconfigured(NAME);
const supabase = makeClient(config);

console.log(`Proyecto: ${new URL(config.url).host}`);

const { data: services, error: servicesError } = await supabase
  .from("services")
  .select("id,name,slug,active,sort_order")
  .eq("active", true)
  .order("sort_order", { ascending: true })
  .limit(100);

if (servicesError) {
  fail(`lectura de services: ${servicesError.message}`);
} else {
  ok(`${services.length} servicios activos visibles para anon`);
}

const { data: barbers, error: barbersError } = await supabase
  .from("barbers")
  .select("id,name,slug,active,sort_order")
  .eq("active", true)
  .order("sort_order", { ascending: true })
  .limit(100);

if (barbersError) {
  fail(`lectura de barbers: ${barbersError.message}`);
} else {
  ok(`${barbers.length} barberos activos visibles para anon`);
}

const { error: profilesError } = await supabase
  .from("profiles")
  .select("id")
  .limit(1);

if (profilesError) {
  ok("profiles no es legible por anon");
} else {
  fail("profiles devolvió datos a anon: revisar grants y RLS");
}

if (servicesError || barbersError) {
  console.error("\nRevisá docs/SUPABASE.md (migraciones, grants y RLS).");
} else {
  console.log(`\n${NAME}: conexión y lectura pública verificadas.`);
}

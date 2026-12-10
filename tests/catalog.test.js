import assert from "node:assert/strict";
import test from "node:test";
import {
  CATEGORY_LABELS,
  fallbackBarbers,
  fallbackGallery,
  fallbackServices,
} from "../src/data/fallbackContent.js";

const VALID_CATEGORIES = Object.keys(CATEGORY_LABELS);

function uniqueSlugs(items) {
  return new Set(items.map((item) => item.slug)).size === items.length;
}

test("los servicios de respaldo tienen slugs únicos", () => {
  assert.ok(uniqueSlugs(fallbackServices));
});

test("los barberos de respaldo tienen slugs únicos", () => {
  assert.ok(uniqueSlugs(fallbackBarbers));
});

test("cada servicio tiene precio y duración válidos", () => {
  for (const service of fallbackServices) {
    assert.ok(service.name.trim().length > 0, `sin nombre: ${service.id}`);
    assert.ok(
      Number.isInteger(service.price_uyu) && service.price_uyu > 0,
      `precio inválido en ${service.slug}`,
    );
    assert.ok(
      Number.isFinite(service.duration_min) && service.duration_min >= 15,
      `duración inválida en ${service.slug}`,
    );
    assert.ok(
      VALID_CATEGORIES.includes(service.category),
      `categoría desconocida en ${service.slug}`,
    );
    assert.equal(typeof service.active, "boolean");
  }
});

test("hay al menos un servicio activo y destacado", () => {
  assert.ok(fallbackServices.some((service) => service.active));
  assert.ok(fallbackServices.some((service) => service.active && service.featured));
});

test("los barberos usan slugs en minúsculas con guiones", () => {
  for (const barber of fallbackBarbers) {
    assert.match(barber.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(barber.name.trim().length > 0);
  }
});

test("la galería tiene alt descriptivo y rutas locales", () => {
  for (const item of fallbackGallery) {
    assert.ok(item.alt && item.alt.length >= 15, `alt corto en ${item.id}`);
    assert.match(item.src, /^\/images\/[\w-]+\.jpg$/);
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  formatCount,
  formatDateLong,
  formatDateShort,
  formatDateTime,
  formatDuration,
  formatPrice,
  formatPriceUYU,
  formatTime,
  toDateTimeLocalValue,
} from "../src/lib/format.js";

const DASH = "—";

function normalize(value) {
  return String(value).normalize("NFKC").replace(/[\u00a0\u202f]/g, " ");
}

test("el precio se muestra en pesos uruguayos sin decimales", () => {
  assert.equal(normalize(formatPrice(1200)), "$ 1.200");
  assert.equal(normalize(formatPriceUYU(800)), "$ 800");
});

test("el precio inválido cae en un guion", () => {
  assert.equal(formatPrice("no es un número"), DASH);
  assert.equal(formatPrice(undefined), DASH);
});

test("la duración se expresa en minutos u horas", () => {
  assert.equal(formatDuration(30), "30 min");
  assert.equal(formatDuration(45), "45 min");
  assert.equal(formatDuration(60), "1 h");
  assert.equal(formatDuration(75), "1 h 15 min");
  assert.equal(formatDuration(120), "2 h");
});

test("la duración inválida cae en un guion", () => {
  assert.equal(formatDuration(0), DASH);
  assert.equal(formatDuration(-10), DASH);
  assert.equal(formatDuration("x"), DASH);
});

test("las fechas se muestran en hora de Montevideo", () => {
  const value = "2026-12-10T14:00:00.000Z";
  assert.equal(formatDateLong(value), "Jueves, 10 de diciembre de 2026");
  assert.equal(formatDateShort(value), "10 dic");
  assert.equal(formatTime(value), "11:00");
  assert.equal(formatDateTime(value), "10 dic, 11:00");
});

test("una fecha inválida cae en un guion", () => {
  assert.equal(formatDateLong("no es fecha"), DASH);
  assert.equal(formatDateShort("no es fecha"), DASH);
  assert.equal(formatTime("no es fecha"), DASH);
  assert.equal(formatDateTime("no es fecha"), DASH);
});

test("el valor para datetime-local conserva la hora local del navegador", () => {
  const value = toDateTimeLocalValue(new Date(2026, 11, 10, 9, 5));
  assert.equal(value, "2026-12-10T09:05");
});

test("formatCount singular y plural", () => {
  assert.equal(formatCount(1, "servicio", "servicios"), "1 servicio");
  assert.equal(formatCount(6, "servicio", "servicios"), "6 servicios");
});

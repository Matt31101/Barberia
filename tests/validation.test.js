import assert from "node:assert/strict";
import test from "node:test";
import {
  firstErrorField,
  normalizePhone,
  validateBooking,
  validateInquiry,
} from "../src/lib/validation.js";

const NOW = new Date("2026-12-10T15:00:00.000Z");
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

function isoFromNow(offsetMs) {
  return new Date(NOW.getTime() + offsetMs).toISOString();
}

function validBooking(overrides = {}) {
  return {
    customer_name: "Ana Pérez",
    phone: "+598 99 123 456",
    email: "",
    service_id: "svc-corte-clasico",
    barber_id: "",
    preferred_at: isoFromNow(60 * MINUTE),
    message: "",
    ...overrides,
  };
}

test("una solicitud completa es válida", () => {
  const result = validateBooking(validBooking(), NOW);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test("el nombre exige entre 2 y 120 caracteres", () => {
  assert.equal(validateBooking(validBooking({ customer_name: " A " }), NOW).valid, false);
  assert.equal(
    validateBooking(validBooking({ customer_name: "x".repeat(121) }), NOW).valid,
    false,
  );
  assert.equal(
    validateBooking(validBooking({ customer_name: "  Ana  " }), NOW).valid,
    true,
  );
});

test("el teléfono acepta solo caracteres permitidos y largo correcto", () => {
  const short = validateBooking(validBooking({ phone: "12345" }), NOW);
  assert.equal(short.errors.phone, "El teléfono parece incompleto.");

  const letters = validateBooking(validBooking({ phone: "099abc12" }), NOW);
  assert.match(letters.errors.phone, /solo números/);

  const long = validateBooking(validBooking({ phone: "1".repeat(26) }), NOW);
  assert.match(long.errors.phone, /demasiado largo/);

  assert.equal(
    validateBooking(validBooking({ phone: "+598 (99) 123-456" }), NOW).valid,
    true,
  );
});

test("el email es opcional, pero si viene debe ser válido", () => {
  assert.equal(validateBooking(validBooking({ email: "" }), NOW).valid, true);
  assert.equal(
    validateBooking(validBooking({ email: "ana@ejemplo.com" }), NOW).valid,
    true,
  );
  assert.equal(
    validateBooking(validBooking({ email: "ana@ejemplo" }), NOW).valid,
    false,
  );
  assert.equal(
    validateBooking(validBooking({ email: "ana ejemplo.com" }), NOW).valid,
    false,
  );
});

test("el servicio es obligatorio", () => {
  const result = validateBooking(validBooking({ service_id: "" }), NOW);
  assert.equal(result.errors.service_id, "Elegí un servicio.");
});

test("la fecha debe estar al menos 30 minutos adelante", () => {
  const past = validateBooking(
    validBooking({ preferred_at: isoFromNow(-5 * MINUTE) }),
    NOW,
  );
  assert.match(past.errors.preferred_at, /30 minutos/);

  const exactly30 = validateBooking(
    validBooking({ preferred_at: isoFromNow(30 * MINUTE) }),
    NOW,
  );
  assert.equal(exactly30.valid, true);

  const in29 = validateBooking(
    validBooking({ preferred_at: isoFromNow(29 * MINUTE) }),
    NOW,
  );
  assert.equal(in29.valid, false);
});

test("la fecha no puede superar los 120 días", () => {
  const limit = validateBooking(
    validBooking({ preferred_at: isoFromNow(120 * DAY) }),
    NOW,
  );
  assert.equal(limit.valid, true);

  const beyond = validateBooking(
    validBooking({ preferred_at: isoFromNow(120 * DAY + MINUTE) }),
    NOW,
  );
  assert.match(beyond.errors.preferred_at, /120 días/);
});

test("una fecha vacía o inválida se informa", () => {
  assert.match(
    validateBooking(validBooking({ preferred_at: "" }), NOW).errors.preferred_at,
    /Elegí el día/,
  );
  assert.match(
    validateBooking(validBooking({ preferred_at: "no-es-fecha" }), NOW).errors
      .preferred_at,
    /no son válidas/,
  );
});

test("el mensaje de reserva admite hasta 600 caracteres", () => {
  assert.equal(
    validateBooking(validBooking({ message: "x".repeat(600) }), NOW).valid,
    true,
  );
  assert.equal(
    validateBooking(validBooking({ message: "x".repeat(601) }), NOW).valid,
    false,
  );
});

test("la consulta exige un mensaje de 5 a 1000 caracteres", () => {
  const base = {
    customer_name: "Ana Pérez",
    phone: "+598 99 123 456",
    email: "",
    message: "Consulta",
  };

  assert.equal(validateInquiry(base).valid, true);
  assert.equal(validateInquiry({ ...base, message: "hola" }).valid, false);
  assert.equal(validateInquiry({ ...base, message: "x".repeat(1000) }).valid, true);
  assert.equal(validateInquiry({ ...base, message: "x".repeat(1001) }).valid, false);
});

test("firstErrorField respeta el orden visual", () => {
  const errors = { message: "x", preferred_at: "y", phone: "z" };
  assert.equal(firstErrorField(errors), "phone");
  assert.equal(firstErrorField({}), null);
});

test("normalizePhone colapsa espacios y recorta", () => {
  assert.equal(normalizePhone("  +598   99 123 456 "), "+598 99 123 456");
});

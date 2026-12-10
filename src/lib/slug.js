import { stripDiacritics } from "./text.js";

/** "Corte + Barba" → "corte-barba". */
export function slugify(value = "") {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

/** Devuelve un slug libre agregando -2, -3, etc. */
export function uniqueSlug(base, taken = []) {
  const selected = new Set(taken);
  const root = slugify(base) || "item";
  if (!selected.has(root)) return root;
  let index = 2;
  while (selected.has(`${root}-${index}`)) index += 1;
  return `${root}-${index}`;
}

const base = (import.meta.env?.BASE_URL || "/").replace(/\/$/, "");

/**
 * Resuelve una ruta local contra el base de Vite (por ejemplo /Barberia/ en
 * GitHub Pages). Las URLs absolutas y los data/blob se devuelven sin tocar.
 */
export function assetUrl(value) {
  if (!value) return value;
  if (/^(https?:)?\/\//.test(value) || value.startsWith("data:") || value.startsWith("blob:")) {
    return value;
  }
  if (base && value.startsWith(`${base}/`)) return value;
  return `${base}/${String(value).replace(/^\/+/, "")}`;
}

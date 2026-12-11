import { useEffect } from "react";
import { siteConfig } from "./siteConfig.js";

function setMeta(attribute, key, content) {
  if (!content) return;
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function setCanonical(href) {
  let node = document.head.querySelector('link[rel="canonical"]');
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", "canonical");
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
}

const basePath = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function withBase(pathname) {
  if (!pathname) return window.location.pathname;
  if (basePath && pathname.startsWith(`${basePath}/`)) return pathname;
  return `${basePath}${pathname}`;
}

function assetPath(value) {
  if (!value) return `${basePath}/images/hero.jpg`;
  if (/^https?:\/\//.test(value)) return value;
  return `${basePath}/${value.replace(/^\/+/, "")}`;
}

/**
 * Actualiza title, description, canonical, robots y Open Graph por ruta.
 */
export function useDocumentTitle({
  title,
  description = siteConfig.description,
  path,
  noindex = false,
  image,
  type = "website",
} = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${siteConfig.legalName}`
      : `${siteConfig.legalName} — ${siteConfig.tagline}`;

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    const route = withBase(path);
    const canonical = new URL(route, siteConfig.url).toString();
    setCanonical(canonical);

    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:type", type);
    setMeta("property", "og:image", new URL(assetPath(image), siteConfig.url).toString());
  }, [title, description, path, noindex, image, type]);
}

import type { APIRoute } from "astro";
import { projects } from "../data/projects";
import { href, locales } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const paths = ["", ...projects.map((p) => `/projects/${p.slug}`)];
  const urls = paths
    .flatMap((path) => locales.map((locale) => new URL(href(locale, path), site).href))
    .map((loc) => `<url><loc>${loc}</loc></url>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};

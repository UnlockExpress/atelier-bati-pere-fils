import type { APIRoute } from "astro";
import { company } from "../data/company";

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", company.url).href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

import { business } from "../data/business";

export function pageUrl(path: string): string {
  if (path === "/" || path === "") return `${business.url}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${business.url}${withSlash}`;
}

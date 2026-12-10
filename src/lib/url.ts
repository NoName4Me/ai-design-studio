/**
 * Prefix an internal route with Astro's configured BASE_URL so links work
 * identically on local dev (`/`), Cloudflare (`/`), and GitHub Pages (`/ai-design-studio/`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}` || '/';
}

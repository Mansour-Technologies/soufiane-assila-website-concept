/** Join a site-relative path with the configured base (GitHub Pages sub-path). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : import.meta.env.BASE_URL + '/';
  const clean = path.replace(/^\/+/, '');
  return base + clean;
}

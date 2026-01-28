const ABSOLUTE_URL_REGEX = /^(?:[a-z]+:)?\/\//i;

export function resolvePublicPath(path) {
  if (!path) {
    return '';
  }
  if (ABSOLUTE_URL_REGEX.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}

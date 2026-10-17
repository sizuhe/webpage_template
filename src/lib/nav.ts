/** Normalises a path so "/about", "/about/" and "/about/#team" compare equal. */
function clean(path: string): string {
  const noHash = path.split('#')[0].split('?')[0];
  return noHash.endsWith('/') ? noHash : `${noHash}/`;
}

/**
 * True when `href` is the current page or one of its parents.
 * "/" only matches the home page itself; "/blog/" also matches "/blog/my-post/".
 */
export function isActive(href: string, currentPath: string): boolean {
  if (/^[a-z]+:/i.test(href)) return false; // external links
  const target = clean(href);
  const current = clean(currentPath);
  return target === '/' ? current === '/' : current.startsWith(target);
}

// Prefixes public asset paths when the app is served from a sub-path
// (GitHub Pages project site). Empty locally.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}

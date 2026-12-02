export function useSitePath(): (path: string) => string {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, "");

  return path => (path.startsWith("/") && !path.startsWith("//") ? `${base}${path}` : path);
}

export const Locales = ["en", "ru", "ua", "es", "pl", "fa", "id"] as const;
export const LocaleCatalogPath = "/translations";

export function resolveLocale(locale: unknown): (typeof Locales)[number] {
  return Locales.find(value => value === locale) ?? "en";
}

export function localePath(basePath: string, locale: unknown): string {
  const code = resolveLocale(locale);

  if (code === "en") return basePath;

  return `/${code}${basePath === "/" ? "" : basePath}`;
}


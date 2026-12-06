/*
 * A list of locales that have translations
 */
export const Locales = [
  // These three locales should stay in this ordering
  "en",
  "ru",
  "uk",
  // The ordering of the next locales is based on the number of speakers worldwide
  "es",
  "id",
  "ja",
  "fa",
  "pl",
] as const;
export const LocaleCatalogPath = "/translations";

export function resolveLocale(locale: unknown): (typeof Locales)[number] {
  return Locales.find(value => value === locale) ?? "en";
}

export function localePath(basePath: string, locale: unknown): string {
  const code = resolveLocale(locale);

  if (code === "en") return basePath;

  return `/${code}${basePath === "/" ? "" : basePath}`;
}


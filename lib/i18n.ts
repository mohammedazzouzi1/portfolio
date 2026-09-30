export type Locale = "fr" | "en";
export type Localized = Record<Locale, string>;
export const l = (fr: string, en: string): Localized => ({ fr, en });
export const homePath = (locale: Locale) => (locale === "fr" ? "/" : "/en");
export const projectPath = (locale: Locale, slug: string) =>
  `${locale === "fr" ? "" : "/en"}/projects/${slug}`;

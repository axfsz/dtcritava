export const locales = ["en", "cn", "bm"] as const;
export type Locale = (typeof locales)[number];

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  cn: () => import("./dictionaries/cn.json").then((module) => module.default),
  bm: () => import("./dictionaries/bm.json").then((module) => module.default)
};

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}

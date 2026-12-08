import { createContext, useContext, type ReactNode } from "react";

import { ar } from "@/content/ar";
import { fr, type Content } from "@/content/fr";

export type Locale = "fr" | "ar";

// Every page exists at a French path and an Arabic twin under /ar.
export const routes = {
  home: { fr: "/", ar: "/ar" },
  farm: { fr: "/elevage", ar: "/ar/elevage" },
  tech: { fr: "/technologie", ar: "/ar/technologie" },
  products: { fr: "/produits", ar: "/ar/produits" },
  quality: { fr: "/qualite", ar: "/ar/qualite" },
  pros: { fr: "/professionnels", ar: "/ar/professionnels" },
  contact: { fr: "/contact", ar: "/ar/contact" },
} as const;

export type PageKey = keyof typeof routes;

export const pageKeys = Object.keys(routes) as PageKey[];

const dictionaries: Record<Locale, Content> = { fr, ar };

export function getContent(locale: Locale): Content {
  return dictionaries[locale];
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "fr";
}

export function pageFromPath(pathname: string): PageKey {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const locale = localeFromPath(clean);
  return pageKeys.find((key) => routes[key][locale] === clean) ?? "home";
}

const LocaleContext = createContext<Locale>("fr");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: dictionaries[locale], dir: locale === "ar" ? ("rtl" as const) : ("ltr" as const) };
}

import { getContent, type Locale, type PageKey } from "@/lib/i18n";

export function pageHead(page: PageKey, locale: Locale) {
  const { title, description } = getContent(locale).seo[page];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale === "ar" ? "ar_TN" : "fr_TN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

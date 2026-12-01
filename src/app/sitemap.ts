import type { MetadataRoute } from "next";
import { absoluteUrl, lastModifiedFor, localesFor, routes } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const available = localesFor(route);
    const languages: Record<string, string> = {};
    for (const l of available) {
      languages[l] = absoluteUrl(l, route);
    }
    languages["x-default"] = absoluteUrl("en", route);

    for (const locale of available) {
      entries.push({
        url: absoluteUrl(locale, route),
        lastModified: lastModifiedFor(locale, route),
        ...(available.length > 1 ? { alternates: { languages } } : {}),
      });
    }
  }

  return entries;
}

import type { Content } from "./i18n";
import { site } from "./site";

export type SeoEntry = {
  title: string;
  description: string;
};

const SITE_ORIGIN = site.url.replace(/\/$/, "");

export function canonicalUrl(pathname: string): string {
  if (!pathname || pathname === "/") return `${SITE_ORIGIN}/`;
  const trimmed = pathname.replace(/\/+$/, "");
  return `${SITE_ORIGIN}${trimmed}`;
}

export function seoForPath(pathname: string, content: Content): SeoEntry {
  const routes = content.meta.routes;
  if (pathname === "/") return routes.home;
  if (pathname === "/works") return routes.works;
  if (pathname === "/cases") return routes.cases;
  if (pathname === "/patents") return routes.patents;
  if (pathname === "/experience") return routes.experience;

  if (pathname.startsWith("/cases/")) {
    const slug = pathname.slice("/cases/".length);
    const study = content.casesPage.cases.find((item) => item.id === slug);
    if (study) {
      return {
        title: `${study.name}｜${routes.cases.title}`,
        description: study.tagline,
      };
    }
  }

  return routes.notFound;
}

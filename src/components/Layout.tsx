import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useContent } from "../i18n";
import { canonicalUrl, seoForPath } from "../seo";
import { Footer } from "./Footer";
import { Header } from "./Header";

function setMeta(selector: string, content: string) {
  const node = document.querySelector(selector);
  if (node) node.setAttribute("content", content);
}

function setCanonical(href: string) {
  let node = document.querySelector('link[rel="canonical"]');
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", "canonical");
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
}

export function Layout() {
  const { pathname, hash } = useLocation();
  const content = useContent();

  useEffect(() => {
    const seo = seoForPath(pathname, content);
    const canonical = canonicalUrl(pathname);

    document.documentElement.lang = content.meta.htmlLang;
    document.title = seo.title;
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[name="keywords"]', content.meta.keywords);
    setMeta('meta[property="og:locale"]', content.meta.ogLocale);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
    setCanonical(canonical);
  }, [content, pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen w-full flex-col text-foreground-900">
      <Header />
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

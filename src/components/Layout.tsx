import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useContent } from "../i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";

function setMeta(selector: string, content: string) {
  const node = document.querySelector(selector);
  if (node) node.setAttribute("content", content);
}

export function Layout() {
  const { pathname, hash } = useLocation();
  const content = useContent();

  useEffect(() => {
    document.documentElement.lang = content.meta.htmlLang;
    document.title = content.meta.title;
    setMeta('meta[name="description"]', content.meta.description);
    setMeta('meta[name="keywords"]', content.meta.keywords);
    setMeta('meta[property="og:locale"]', content.meta.ogLocale);
    setMeta('meta[property="og:title"]', content.meta.title);
    setMeta('meta[property="og:description"]', content.meta.description);
    setMeta('meta[name="twitter:title"]', content.meta.title);
    setMeta('meta[name="twitter:description"]', content.meta.description);
  }, [content]);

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

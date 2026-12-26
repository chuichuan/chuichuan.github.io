import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useContent } from "../i18n";
import { NAV_EN, site } from "../site";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const content = useContent();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-foreground-950/10 bg-background-50/90 backdrop-blur-md transition-shadow ${scrolled ? "shadow-[0_1px_0_0_rgba(0,0,0,0.04)]" : ""}`}
    >
      <div className="flex h-[84px] w-full items-center justify-between gap-4 px-4 md:px-8">
        <Link to="/" className="flex cursor-pointer items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-foreground-950/25 font-label text-[13px] font-semibold tracking-tight text-foreground-950">
            IC
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-[18px] font-bold text-foreground-950">
              {site.name}
            </span>
            <span className="label-mono block text-[11.5px] text-foreground-500">
              {content.nav.roleTag}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-0.5 md:flex">
          {content.nav.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.key === "home"}
              className={({ isActive }) =>
                `group relative cursor-pointer rounded-full px-3.5 py-2 text-[16px] transition-colors ${isActive ? "text-foreground-950" : "text-foreground-500 hover:text-foreground-950"}`
              }
            >
              {({ isActive }) => (
                <span className="flex items-center gap-2">
                  <span>{item.label}</span>
                  <span
                    className={`hidden font-label text-[10.5px] uppercase tracking-[0.12em] lg:inline ${isActive ? "text-primary-600" : "text-foreground-400"}`}
                  >
                    {NAV_EN[item.key as keyof typeof NAV_EN]}
                  </span>
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-px bg-primary-500 transition-transform ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <a
            href={`mailto:${site.email}`}
            className="group hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-foreground-950 px-5 py-3 text-[16px] text-background-50 transition-colors hover:bg-primary-700 lg:flex"
          >
            <span>{content.nav.contactCta}</span>
            <i
              className="ri-arrow-right-up-line text-base leading-none"
              aria-hidden="true"
            />
          </a>
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? content.nav.menuClose : content.nav.menuOpen}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 cursor-pointer items-center justify-center border border-foreground-950/20 text-foreground-950 md:hidden"
        >
          <i
            className={`${menuOpen ? "ri-close-line" : "ri-menu-line"} text-xl leading-none`}
            aria-hidden="true"
          />
        </button>
      </div>
      {menuOpen && (
        <div className="border-t border-foreground-950/10 bg-background-50 px-4 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col">
            {content.nav.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.key === "home"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex cursor-pointer items-center justify-between border-b border-foreground-950/10 py-3.5 text-[17px] ${isActive ? "text-primary-700" : "text-foreground-800"}`
                }
              >
                <span>{item.label}</span>
                <span className="font-label text-[11px] uppercase tracking-[0.16em] text-foreground-400">
                  {NAV_EN[item.key as keyof typeof NAV_EN]}
                </span>
              </NavLink>
            ))}
          </nav>
          <div className="mt-5">
            <LanguageSwitcher fullWidth={true} />
          </div>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-foreground-950 px-5 py-3 text-[15px] text-background-50"
          >
            <i
              className="ri-mail-line text-base leading-none"
              aria-hidden="true"
            />
            {site.email}
          </a>
        </div>
      )}
    </header>
  );
}

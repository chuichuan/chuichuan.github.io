import { Link } from "react-router-dom";
import { useContent } from "../i18n";
import { footerProductUrls, site, type FooterProductId } from "../site";
import { LanguageSwitcher } from "./LanguageSwitcher";

const footerProductLinkClass =
  "cursor-pointer text-[16px] text-foreground-700 transition-colors hover:text-primary-700";

function isFooterProductId(id: string): id is FooterProductId {
  return id in footerProductUrls;
}

function FooterProductLink({ id, name }: { id: string; name: string }) {
  if (!isFooterProductId(id)) return name;
  return (
    <a
      href={footerProductUrls[id]}
      target="_blank"
      rel="noopener noreferrer"
      className={footerProductLinkClass}
    >
      {name}
    </a>
  );
}

export function Footer() {
  let e = useContent(),
    t = e.nav.items.filter((e) => e.key !== `home`);
  return (
    <footer className="border-t border-foreground-950/10 bg-background-100">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="label-mono text-foreground-500">{e.footer.eyebrow}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block break-all font-heading text-xl font-bold text-foreground-950 underline decoration-primary-400 decoration-2 underline-offset-[6px] transition-colors hover:text-primary-700 md:text-2xl"
            >
              {site.email}
            </a>
            <p className="mt-4 max-w-sm text-[16px] leading-[1.9] text-foreground-600">
              {e.footer.description}
            </p>
            <div className="mt-6">
              <LanguageSwitcher />
            </div>
          </div>
          <div>
            <p className="label-mono text-foreground-500">
              {e.footer.pagesLabel}
            </p>
            <ul className="mt-3 space-y-2.5">
              {t.map((e) => (
                <li key={e.to}>
                  <Link
                    to={e.to}
                    className="cursor-pointer text-[16px] text-foreground-700 transition-colors hover:text-primary-700"
                  >
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <a
                href={site.brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-logo-surface flex h-9 w-9 shrink-0 items-center justify-center border border-foreground-950/15"
                aria-label={e.footer.brandAlt}
              >
                <picture>
                  <source srcSet={site.brand.mark.webp} type="image/webp" />
                  <img
                    src={site.brand.mark.png}
                    alt=""
                    width={28}
                    height={28}
                    className="brand-logo brand-logo--mark"
                    decoding="async"
                  />
                </picture>
              </a>
              <p className="label-mono text-foreground-500">
                {e.footer.productsLabel}
              </p>
            </div>
            <ul className="mt-3 space-y-3 text-[16px] text-foreground-700">
              {e.footer.products.map((product) =>
                product.parts ? (
                  <li
                    key={product.id}
                    className="flex flex-wrap items-baseline"
                  >
                    {product.parts.map((part, index) => (
                      <span
                        key={part.id}
                        className="inline-flex items-baseline"
                      >
                        {index > 0 ? (
                          <span
                            className="px-1 text-foreground-500"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                        ) : null}
                        <FooterProductLink id={part.id} name={part.name} />
                      </span>
                    ))}
                  </li>
                ) : (
                  <li key={product.id}>
                    <FooterProductLink
                      id={product.id}
                      name={product.name ?? ""}
                    />
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-foreground-950/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-label text-[12px] uppercase tracking-[0.12em] text-foreground-500">
            {e.footer.copyright}
          </p>
          <p className="text-[14px] text-foreground-500">{e.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}

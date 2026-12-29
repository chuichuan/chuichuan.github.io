import { useContent } from "../../i18n";
import {
  brandProductAssets,
  site,
  type BrandProductId,
} from "../../site";

function isBrandProductId(id: string): id is BrandProductId {
  return id in brandProductAssets;
}

export function HomeBrand() {
  const brand = useContent().home.brand;

  return (
    <section
      id="brand"
      className="scroll-mt-24 border-b border-foreground-950/10 bg-background-50"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <p className="label-mono text-primary-600">{brand.eyebrow}</p>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <div>
            <div className="brand-logo-surface inline-flex w-full items-center border border-foreground-950/15 px-5 py-4 md:px-8 md:py-6">
              <picture>
                <source srcSet={site.brand.logo.webp} type="image/webp" />
                <img
                  src={site.brand.logo.png}
                  alt={brand.logoAlt}
                  width={1400}
                  height={318}
                  className="brand-logo brand-logo--hero"
                  decoding="async"
                />
              </picture>
            </div>
            <h2 className="mt-6 text-[1.75rem] font-bold text-foreground-950 md:text-[2.5rem]">
              {brand.title}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.95] text-foreground-600 md:text-[17px]">
              {brand.lead}
            </p>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.95] text-foreground-600">
              {brand.hardwareNote}
            </p>
            <a
              href={site.brand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-foreground-950 px-6 py-3.5 text-[15px] text-background-50 transition-colors hover:bg-primary-700"
            >
              {brand.cta}
              <i
                className="ri-external-link-line text-base leading-none"
                aria-hidden="true"
              />
            </a>
          </div>
          <div className="grid gap-6">
            {brand.products.map((product) => {
              if (!isBrandProductId(product.id)) return null;
              const assets = brandProductAssets[product.id];
              return (
                <a
                  key={product.id}
                  href={assets.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex cursor-pointer flex-col border border-foreground-950/20 bg-background-100 transition-all hover:border-foreground-950/30 hover:shadow-[0_24px_50px_-36px_rgba(40,30,20,0.6)]"
                >
                  <div className="brand-logo-surface brand-logo-plate flex items-center border-b border-foreground-950/10 px-5 py-5 md:px-6">
                    <picture>
                      <source srcSet={assets.logo.webp} type="image/webp" />
                      <img
                        src={assets.logo.png}
                        alt={product.logoAlt}
                        className="brand-logo brand-logo--product"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="font-label text-[11px] uppercase tracking-[0.16em] text-primary-600">
                      {product.role}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-foreground-950 md:text-[1.4rem]">
                      {product.name}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.9] text-foreground-700">
                      {product.summary}
                    </p>
                    <span className="mt-5 flex items-center gap-1.5 text-[15px] text-primary-700">
                      {product.urlLabel}
                      <i
                        className="ri-arrow-right-up-line text-sm leading-none"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

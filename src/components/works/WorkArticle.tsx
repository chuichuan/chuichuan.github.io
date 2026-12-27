import type { WorkItem } from "../../contentTypes";
import { productAssets } from "../../site";

export function WorkArticle({
  work: e,
  reversed: t = false,
}: {
  work: WorkItem;
  reversed?: boolean;
}) {
  let n = productAssets[e.id];
  return (
    <article
      id={e.id}
      className="scroll-mt-24 border-b border-foreground-950/10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-9 lg:grid-cols-2 lg:gap-14 lg:items-center">
          <div className={`relative ${t ? `lg:order-2` : ``}`}>
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-foreground-950/20 bg-foreground-950">
              <img
                src={n.image}
                alt={e.imageAlt}
                title={`${e.name} ${e.category}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div
              className="absolute -bottom-3 -right-3 hidden h-20 w-20 border-b border-r border-primary-500/60 sm:block"
              aria-hidden="true"
            />
            <span className="absolute left-4 top-4 bg-foreground-950/90 px-2.5 py-1 font-label text-[11px] uppercase tracking-[0.16em] text-background-50/80">
              {e.index} / {e.category}
            </span>
          </div>
          <div className={t ? `lg:order-1` : ``}>
            <p className="label-mono text-primary-600">{e.subtitle}</p>
            <h2 className="mt-3 text-[1.75rem] font-bold leading-tight text-foreground-950 md:text-[2.3rem]">
              {e.name}
            </h2>
            <p className="mt-3 font-heading text-[17px] text-foreground-800 md:text-xl">
              {e.tagline}
            </p>
            <p className="mt-4 text-[15px] leading-[1.95] text-foreground-600 md:text-[16px]">
              {e.summary}
            </p>
            <ul className="mt-6 space-y-2.5">
              {e.highlights.map((e) => (
                <li
                  key={e}
                  className="flex gap-3 text-[15px] leading-[1.9] text-foreground-700 md:text-[15px]"
                >
                  <i
                    className="ri-check-line mt-1 shrink-0 text-base leading-none text-accent-600"
                    aria-hidden="true"
                  />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {e.tech.map((e) => (
                <span
                  key={e}
                  className="border border-foreground-950/20 bg-background-100 px-2.5 py-1 font-label text-[11px] tracking-[0.06em] text-foreground-700"
                >
                  {e}
                </span>
              ))}
            </div>
            <a
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-foreground-950 px-5 py-3 text-[15px] text-background-50 transition-colors hover:bg-primary-700"
            >
              {e.urlLabel}
              <i
                className="ri-external-link-line text-base leading-none"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

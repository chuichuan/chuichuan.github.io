import { Link } from "react-router-dom";
import { useContent } from "../../i18n";
import { productAssets } from "../../site";
import { MetricNotes } from "../MetricNotes";

export function HomeWorks() {
  let e = useContent(),
    t = e.home.works,
    n = e.worksPage.works.filter((e) => e.kind === `software`),
    r = e.worksPage.works.find((e) => e.kind === `algorithm`);
  return (
    <section className="border-b border-foreground-950/10 bg-background-100">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-primary-600">{t.eyebrow}</p>
            <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.5rem]">
              {t.title}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.95] text-foreground-600">
              {t.lead}
            </p>
          </div>
          <Link
            to="/works"
            className="flex cursor-pointer items-center gap-2 self-start whitespace-nowrap text-[15px] text-foreground-900 underline decoration-foreground-950/30 decoration-1 underline-offset-[6px] transition-colors hover:text-primary-700 md:self-auto"
          >
            {t.readMore}
            <i
              className="ri-arrow-right-line text-base leading-none"
              aria-hidden="true"
            />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {n.map((e) => {
            let t = productAssets[e.id];
            return (
              <a
                key={e.id}
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer flex-col overflow-hidden border border-foreground-950/20 bg-background-50 transition-all hover:border-foreground-950/30 hover:shadow-[0_24px_50px_-36px_rgba(40,30,20,0.6)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-foreground-950">
                  <img
                    src={t.image}
                    alt={e.imageAlt}
                    title={`${e.name} ${e.category}`}
                    className="h-full w-full object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 flex items-center gap-2 bg-foreground-950/90 px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-label text-[11px] tracking-[0.14em] text-primary-300">
                      {e.index}
                    </span>
                    <span className="font-label text-[11px] uppercase tracking-[0.14em] text-background-50/70">
                      {e.category}
                    </span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="font-heading text-xl font-bold text-foreground-950 md:text-[1.4rem]">
                    {e.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-foreground-500">
                    {e.subtitle}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.9] text-foreground-700">
                    {e.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.tech.slice(0, 3).map((e) => (
                      <span
                        key={e}
                        className="border border-foreground-950/20 px-2 py-0.5 font-label text-[11px] tracking-[0.06em] text-foreground-600"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 flex items-center gap-1.5 text-[15px] text-primary-700">
                    {e.urlLabel}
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
        {r && (
          <div className="mt-6 overflow-hidden border border-foreground-950 bg-foreground-950 text-background-50">
            <div className="grid gap-8 p-6 md:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-2 border border-primary-400/50 bg-primary-500/15 px-2.5 py-1">
                    <i
                      className="ri-function-line text-sm leading-none text-primary-300"
                      aria-hidden="true"
                    />
                    <span className="font-label text-[11px] uppercase tracking-[0.14em] text-primary-200">
                      {t.algoBadge}
                    </span>
                  </span>
                  <span className="font-label text-[11px] uppercase tracking-[0.14em] text-background-50/45">
                    {t.algoMeta}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-[1.6rem] font-bold text-background-50 md:text-[2rem]">
                  {r.name}
                </h3>
                <p className="mt-2 text-[15px] text-primary-200">{r.tagline}</p>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.95] text-background-50/70">
                  {r.summary}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={productAssets[r.id].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-primary-500 px-5 py-2.5 text-[15px] text-background-50 transition-colors hover:bg-primary-600"
                  >
                    {r.urlLabel}
                    <i
                      className="ri-external-link-line text-base leading-none"
                      aria-hidden="true"
                    />
                  </a>
                  <Link
                    to="/patents"
                    className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-background-50/25 px-5 py-2.5 text-[15px] text-background-50 transition-colors hover:bg-background-50/10"
                  >
                    {t.ctaPatents}
                    <i
                      className="ri-file-shield-2-line text-base leading-none"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-x-5 gap-y-5 border-t border-background-50/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                {t.algoFacts.map((e) => (
                  <div key={e.label}>
                    <dt className="text-[14px] text-background-50/45">
                      {e.label}
                    </dt>
                    <dd className="mt-1 font-heading text-xl font-bold text-background-50">
                      {e.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="px-6 pb-6 md:px-9 md:pb-9">
              <MetricNotes tone="dark" />
            </div>
          </div>
        )}
        <div className="mt-6 flex flex-col gap-4 border border-foreground-950/20 bg-background-50 p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-foreground-950/20 text-foreground-700">
              <i
                className="ri-server-line text-lg leading-none"
                aria-hidden="true"
              />
            </span>
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.16em] text-primary-600">
                {t.hardwareEyebrow}
              </p>
              <p className="mt-1 text-[16px] font-bold text-foreground-950">
                {t.hardwareTitle}
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-foreground-600">
                {t.hardwareList}
              </p>
            </div>
          </div>
          <Link
            to="/works#hardware"
            className="flex cursor-pointer items-center gap-2 self-start whitespace-nowrap border border-foreground-950/25 px-4 py-2.5 text-[15px] text-foreground-800 transition-colors hover:border-foreground-950 hover:bg-background-100 md:self-auto"
          >
            {t.hardwareCta}
            <i
              className="ri-arrow-right-line text-base leading-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

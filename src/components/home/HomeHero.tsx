import { Link } from "react-router-dom";
import { useContent } from "../../i18n";
import { Portrait } from "../Portrait";

export function HomeHero() {
  let e = useContent(),
    t = e.home.hero,
    n = e.worksPage.works.filter((e) => e.kind === `software`),
    r = e.worksPage.works.find((e) => e.kind === `algorithm`);
  return (
    <section className="relative overflow-hidden border-b border-foreground-950/10">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div className="fade-up min-w-0 w-full">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 border border-primary-500/40 bg-primary-50 px-3 py-1">
                <span className="flex h-1.5 w-1.5 items-center justify-center rounded-full bg-primary-500" />
                <span className="font-label text-[12px] uppercase tracking-[0.16em] text-primary-800">
                  {t.badge}
                </span>
              </span>
              <span className="label-mono text-foreground-500">
                {t.location}
              </span>
            </div>
            <div className="mt-6 flex min-w-0 items-center gap-5 sm:gap-6">
              <Portrait size="hero" />
              <h1 className="min-w-0 text-[2.9rem] font-bold leading-[1.05] tracking-tight text-foreground-950 sm:text-[4rem] lg:text-[4.8rem]">
                {t.firstName}
                <br className="hidden sm:block" /> {t.lastName}
              </h1>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span
                className="h-px w-12 bg-foreground-950"
                aria-hidden="true"
              />
              <p className="font-heading text-[17px] font-semibold text-foreground-800 md:text-xl">
                {t.role}
              </p>
            </div>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.95] text-foreground-600 md:text-[17px]">
              {t.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/works"
                className="flex min-w-0 cursor-pointer items-center justify-center gap-2 bg-foreground-950 px-6 py-3.5 text-center text-[15px] text-background-50 transition-colors hover:bg-primary-700"
              >
                {t.ctaWorks}
                <i
                  className="ri-arrow-right-line text-base leading-none"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/patents"
                className="flex min-w-0 cursor-pointer items-center justify-center gap-2 border border-foreground-950/25 px-6 py-3.5 text-center text-[15px] text-foreground-900 transition-colors hover:border-foreground-950 hover:bg-background-100"
              >
                {t.ctaPatents}
                <i
                  className="ri-file-shield-2-line text-base leading-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
          <div className="fade-up relative w-full lg:justify-self-end">
            <div
              className="absolute -left-3 -top-3 hidden h-24 w-24 border-l border-t border-primary-500/50 sm:block"
              aria-hidden="true"
            />
            <div className="relative w-full border border-foreground-950/20 bg-background-50 p-2 shadow-[0_24px_60px_-32px_rgba(40,30,20,0.45)] lg:w-[460px]">
              <div className="bg-foreground-950 p-6 text-background-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary-400" />
                    <span className="h-2 w-2 rounded-full bg-accent-400" />
                    <span className="h-2 w-2 rounded-full bg-background-50/30" />
                  </div>
                  <span className="font-label text-[11.5px] uppercase tracking-[0.12em] text-background-50/55">
                    {t.specEyebrow}
                  </span>
                </div>
                <dl className="mt-7 space-y-3.5">
                  {t.specRows.map((e) => (
                    <div
                      key={e.label}
                      className="grid grid-cols-[88px_1fr] gap-3 border-b border-background-50/10 pb-3.5"
                    >
                      <dt className="font-label text-[12px] tracking-[0.04em] text-background-50/55">
                        {e.label}
                      </dt>
                      <dd className="text-[15px] leading-[1.7] text-background-50/95">
                        {e.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 font-label text-[11.5px] uppercase tracking-[0.12em] text-primary-300">
                  {t.softwareLabel}
                </p>
                <ul className="mt-2">
                  {n.map((e) => (
                    <li
                      key={e.id}
                      className="flex items-start gap-3 border-b border-background-50/10 py-2.5"
                    >
                      <span className="mt-0.5 shrink-0 font-label text-[11px] text-background-50/40">
                        {e.index}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] leading-snug text-background-50/95">
                          {e.name}
                        </p>
                        {"specDescription" in e && e.specDescription ? (
                          <p className="mt-0.5 text-[12px] leading-snug text-background-50/50">
                            {e.specDescription}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-label text-[11.5px] uppercase tracking-[0.12em] text-primary-300">
                  {t.algorithmLabel}
                </p>
                {r && (
                  <div className="mt-2 flex items-baseline gap-3 border-t border-background-50/10 pt-2">
                    <span className="font-label text-[11px] text-primary-300/70">
                      {r.index}
                    </span>
                    <span className="text-[15px] text-background-50/95">
                      {r.name}
                    </span>
                    <span className="ml-auto font-label text-[11px] uppercase tracking-[0.08em] text-background-50/40">
                      {t.algorithmMeta}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-foreground-950/10 py-8 md:grid-cols-4 md:py-10">
          {t.stats.map((e) => (
            <div key={e.label} className="flex flex-col gap-2">
              <div className="flex items-baseline gap-1.5">
                <span className="font-heading text-[2rem] font-bold leading-none text-foreground-950 md:text-[2.5rem]">
                  {e.value}
                </span>
                <span className="text-[13px] text-foreground-500">
                  {e.unit}
                </span>
              </div>
              <span className="text-[14px] leading-snug text-foreground-600 md:text-[15px]">
                {e.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

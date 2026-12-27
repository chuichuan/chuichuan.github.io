import { Link } from "react-router-dom";
import type { WorkItem } from "../../contentTypes";
import { useContent } from "../../i18n";
import { productAssets } from "../../site";
import { MetricNotes } from "../MetricNotes";

export function AlgorithmSection({ work: e }: { work: WorkItem }) {
  let t = useContent().worksPage.algorithm;
  return (
    <section
      id={e.id}
      className="relative scroll-mt-24 overflow-hidden bg-foreground-950 text-background-50"
    >
      <div
        className="blueprint-grid-light absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex flex-wrap items-center gap-3 border-b border-background-50/15 pb-6">
          <span className="flex h-11 w-11 items-center justify-center border border-primary-400/50 bg-primary-500/15 text-primary-300">
            <i
              className="ri-function-line text-lg leading-none"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-label text-[14px] tracking-[0.2em] text-primary-300">
              {t.eyebrow}
            </span>
            <span className="text-[15px] text-background-50/60">{t.note}</span>
          </div>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <p className="font-label text-[12px] tracking-[0.16em] text-background-50/45">
              {e.subtitle}
            </p>
            <h2 className="mt-4 font-heading text-[2rem] font-bold leading-tight text-background-50 md:text-[2.9rem]">
              {e.name}
            </h2>
            <p className="mt-3 font-heading text-[17px] text-primary-200 md:text-xl">
              {e.tagline}
            </p>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.95] text-background-50/70">
              {e.summary}
            </p>
            <ul className="mt-7 space-y-3">
              {e.highlights.map((e) => (
                <li
                  key={e}
                  className="flex gap-3 text-[15px] leading-[1.9] text-background-50/80 md:text-[15px]"
                >
                  <i
                    className="ri-shield-keyhole-line mt-1 shrink-0 text-base leading-none text-primary-300"
                    aria-hidden="true"
                  />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-1.5">
              {e.tech.map((e) => (
                <span
                  key={e}
                  className="border border-background-50/20 px-2.5 py-1 font-label text-[11px] tracking-[0.06em] text-background-50/70"
                >
                  {e}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={productAssets[e.id].url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-primary-500 px-5 py-3 text-[15px] text-background-50 transition-colors hover:bg-primary-600"
              >
                {e.urlLabel}
                <i
                  className="ri-external-link-line text-base leading-none"
                  aria-hidden="true"
                />
              </a>
              <Link
                to="/patents"
                className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-background-50/30 px-5 py-3 text-[15px] text-background-50 transition-colors hover:bg-background-50/10"
              >
                {t.ctaPatents}
                <i
                  className="ri-file-shield-2-line text-base leading-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="border border-background-50/15 bg-background-50/[0.04] p-6 backdrop-blur-sm">
              <p className="font-label text-[11px] uppercase tracking-[0.18em] text-background-50/45">
                {t.coreSpec}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">
                {t.facts.map((e) => (
                  <div key={e.label}>
                    <dt className="text-[14px] text-background-50/50">
                      {e.label}
                    </dt>
                    <dd className="mt-1 font-heading text-[1.4rem] font-bold text-background-50">
                      {e.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 border-t border-background-50/15 pt-4 text-[14px] leading-relaxed text-background-50/60">
                {t.coreNote}
              </p>
            </div>
            <div className="border-l-2 border-primary-400 bg-background-50/[0.03] px-5 py-4">
              <p className="font-label text-[11px] uppercase tracking-[0.18em] text-primary-300">
                {t.splitLabel}
              </p>
              <p className="mt-2 text-[15px] leading-[1.95] text-background-50/75">
                {t.splitNote}
              </p>
            </div>
          </div>
        </div>
        <MetricNotes tone="dark" />
      </div>
    </section>
  );
}

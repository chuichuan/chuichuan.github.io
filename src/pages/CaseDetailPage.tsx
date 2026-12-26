import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import { useContent } from "../i18n";
import { CaseOutcome } from "../components/cases/CaseOutcome";
import { CaseProcess } from "../components/cases/CaseProcess";
import { CaseScene } from "../components/cases/CaseScene";
import { ContactBand } from "../components/ContactBand";
import { NotFoundPage } from "./NotFoundPage";
import { PageHeader } from "../components/PageHeader";

export function CaseDetailPage() {
  let { slug: e } = useParams(),
    t = useContent(),
    n = t.casesPage,
    r = n.cases.findIndex((t) => t.id === e);
  if (r < 0) return <NotFoundPage />;
  let i = n.cases[r],
    a = n.detail,
    o = r > 0 ? n.cases[r - 1] : null,
    s = r < n.cases.length - 1 ? n.cases[r + 1] : null,
    c = t.experiencePage.track.groups
      .flatMap((e) => e.items)
      .filter((e) => i.trackRefs.includes(e.no));
  return (
    <Fragment>
      <PageHeader
        eyebrow={i.category}
        index={i.index}
        title={i.name}
        description={i.tagline}
        meta={i.facts}
      />
      <section className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <Link
            to="/cases"
            className="inline-flex cursor-pointer items-center gap-2 text-[15px] text-foreground-600 transition-colors hover:text-primary-700"
          >
            <i
              className="ri-arrow-left-line text-base leading-none"
              aria-hidden="true"
            />
            {a.backLabel}
          </Link>
          <p className="font-label text-[11px] uppercase tracking-[0.14em] text-foreground-400">
            {i.index} · {i.category}
          </p>
        </div>
      </section>
      <CaseScene study={i} labels={a} />
      <CaseProcess study={i} labels={a} />
      <CaseOutcome study={i} labels={a} />
      <section className="border-b border-foreground-950/10 bg-background-50">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-mono text-primary-600">{a.relatedEyebrow}</p>
              <h2 className="mt-3 text-[1.5rem] font-bold text-foreground-950 md:text-[1.9rem]">
                {a.relatedTitle}
              </h2>
            </div>
            <Link
              to="/experience"
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-[15px] text-foreground-700 underline decoration-primary-300 decoration-2 underline-offset-4 transition-colors hover:text-primary-700"
            >
              {a.trackLink}
              <i
                className="ri-arrow-right-up-line text-base leading-none"
                aria-hidden="true"
              />
            </Link>
          </div>
          <ul className="mt-8 divide-y divide-foreground-950/10 border-y border-foreground-950/15">
            {c.map((e) => (
              <li key={e.no} className="flex gap-4 py-5">
                <span className="font-label text-[12px] leading-none text-primary-600">
                  {e.no}
                </span>
                <div>
                  <h3 className="text-[15px] font-bold text-foreground-950 md:text-[16px]">
                    {e.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.9] text-foreground-600">
                    {e.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {o ? (
              <Link
                to={`/cases/${o.id}`}
                className="group flex cursor-pointer items-center justify-between gap-4 border border-foreground-950/15 bg-background-100 px-5 py-4 transition-colors hover:border-foreground-950/45"
              >
                <span>
                  <span className="label-mono block text-foreground-500">
                    {a.prevLabel}
                  </span>
                  <span className="mt-1 block text-[15px] font-bold text-foreground-950">
                    {o.name}
                  </span>
                </span>
                <i
                  className="ri-arrow-left-line text-lg leading-none text-foreground-500"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <div className="hidden sm:block" aria-hidden="true" />
            )}
            {s && (
              <Link
                to={`/cases/${s.id}`}
                className="group flex cursor-pointer items-center justify-between gap-4 border border-foreground-950/15 bg-background-100 px-5 py-4 text-right transition-colors hover:border-foreground-950/45 sm:col-start-2"
              >
                <i
                  className="ri-arrow-right-line text-lg leading-none text-foreground-500"
                  aria-hidden="true"
                />
                <span>
                  <span className="label-mono block text-foreground-500">
                    {a.nextLabel}
                  </span>
                  <span className="mt-1 block text-[15px] font-bold text-foreground-950">
                    {s.name}
                  </span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>
      <ContactBand
        title={n.contact.title}
        description={n.contact.description}
      />
    </Fragment>
  );
}

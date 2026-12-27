import { Fragment } from "react";
import { useContent } from "../i18n";
import { ContactBand } from "../components/ContactBand";
import { ExperienceTrack } from "../components/experience/ExperienceTrack";
import { PageHeader } from "../components/PageHeader";
import { Portrait } from "../components/Portrait";

export function ExperiencePage() {
  let e = useContent().experiencePage,
    { experience: t, education: n, capabilities: r, track: i } = e;
  return (
    <Fragment>
      <PageHeader
        eyebrow={e.header.eyebrow}
        index={e.header.index}
        title={e.header.title}
        description={e.header.description}
        meta={e.header.meta}
      />
      <section className="border-b border-foreground-950/10">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Portrait size="profile" />
              <p className="mt-8 label-mono text-primary-600">{t.eyebrow}</p>
              <p className="mt-4 font-heading text-[3.6rem] font-bold leading-none text-foreground-950 md:text-[4.4rem]">
                {t.years}
                <span className="ml-2 align-top text-[17px] font-normal text-foreground-500">
                  {t.yearsUnit}
                </span>
              </p>
              <h2 className="mt-5 text-[1.3rem] font-bold leading-snug text-foreground-950 md:text-[1.6rem]">
                {t.title}
              </h2>
              {t.paragraphs.map((e) => (
                <p
                  key={e.slice(0, 12)}
                  className="mt-4 text-[16px] leading-[2] text-foreground-600"
                >
                  {e}
                </p>
              ))}
            </div>
            <div className="divide-y divide-foreground-950/10 border-y border-foreground-950/10">
              {t.highlights.map((e, t) => (
                <div
                  key={e.title}
                  className="flex gap-5 py-5 first:pt-6 last:pb-6"
                >
                  <span className="font-label text-[12px] text-primary-600">
                    0{t + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold text-foreground-950 md:text-[18px]">
                      {e.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.95] text-foreground-600 md:text-[16px]">
                      {e.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ExperienceTrack content={i} />
      <section className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-mono text-primary-600">{n.eyebrow}</p>
              <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.3rem]">
                {n.title}
              </h2>
            </div>
            <p className="text-[14px] text-foreground-500 md:text-[15px]">
              {n.lead}
            </p>
          </div>
          <div className="mt-9 grid gap-px bg-foreground-950/10 sm:grid-cols-2 lg:grid-cols-5">
            {n.items.map((e, t) => {
              let r = t === n.items.length - 1;
              return (
                <div
                  key={e.school}
                  className={`flex flex-col p-5 md:p-6 ${r ? `bg-foreground-950 text-background-50` : `bg-background-100`}`}
                >
                  <span
                    className={`font-label text-[11px] uppercase tracking-[0.16em] ${r ? `text-primary-300` : `text-foreground-500`}`}
                  >
                    {e.stage}
                  </span>
                  <h3
                    className={`mt-3 text-[17px] font-bold leading-snug md:text-[18px] ${r ? `text-background-50` : `text-foreground-950`}`}
                  >
                    {e.school}
                  </h3>
                  {e.department && (
                    <p
                      className={`mt-1 text-[14px] ${r ? `text-background-50/70` : `text-foreground-600`}`}
                    >
                      {e.department}
                    </p>
                  )}
                  <p
                    className={`mt-3 text-[14px] leading-[1.9] ${r ? `text-background-50/60` : `text-foreground-500`}`}
                  >
                    {e.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="border-b border-foreground-950/10">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <p className="label-mono text-primary-600">{r.eyebrow}</p>
          <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.3rem]">
            {r.title}
          </h2>
          <div className="mt-9 grid gap-6 sm:grid-cols-2">
            {r.groups.map((e) => (
              <div
                key={e.title}
                className="border border-foreground-950/20 bg-background-50 p-6 md:p-7"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 bg-primary-500" aria-hidden="true" />
                  <h3 className="text-[17px] font-bold text-foreground-950 md:text-[18px]">
                    {e.title}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {e.items.map((e) => (
                    <span
                      key={e}
                      className="border border-foreground-950/10 bg-background-100 px-3 py-1.5 text-[14px] text-foreground-700"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border-t border-foreground-950/20 pt-4">
              <p className="label-mono text-foreground-500">
                {r.languagesLabel}
              </p>
              <ul className="mt-3 space-y-2">
                {r.languages.map((e) => (
                  <li
                    key={e.label}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <span className="text-[16px] text-foreground-900">
                      {e.label}
                    </span>
                    <span className="text-[14px] text-foreground-500">
                      {e.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-foreground-950/20 pt-4">
              <p className="label-mono text-foreground-500">{r.alsoLabel}</p>
              <ul className="mt-3 space-y-2.5 text-[16px] text-foreground-700">
                {r.also.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ContactBand
        title={e.contact.title}
        description={e.contact.description}
      />
    </Fragment>
  );
}

import { Fragment } from "react";
import { patentFilingRecord } from "../data/patents";
import { useContent } from "../i18n";
import { ContactBand } from "../components/ContactBand";
import { PageHeader } from "../components/PageHeader";
import { PatentAccordion } from "../components/patents/PatentAccordion";

export function PatentsPage() {
  let e = useContent().patentsPage;
  return (
    <Fragment>
      <PageHeader
        eyebrow={e.header.eyebrow}
        index={e.header.index}
        title={e.header.title}
        description={e.header.description}
        meta={e.header.meta}
      />
      <section className="border-b border-foreground-950/10 bg-background-50">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-8 md:py-14">
          <p className="label-mono text-primary-600">{e.filing.eyebrow}</p>
          <h2 className="mt-3 text-[1.5rem] font-bold text-foreground-950 md:text-[1.9rem]">
            {e.filing.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.95] text-foreground-600">
            {e.filing.lead}
          </p>
          <dl className="mt-8 grid gap-px bg-foreground-950/10 md:grid-cols-3">
            <div className="bg-background-50 p-6">
              <dt className="label-mono text-foreground-500">
                {e.filing.jurisdictionLabel}
              </dt>
              <dd className="mt-2 font-heading text-[1.2rem] font-bold text-foreground-950 md:text-[1.35rem]">
                {e.filing.jurisdiction}
              </dd>
            </div>
            <div className="bg-background-50 p-6">
              <dt className="label-mono text-foreground-500">
                {e.filing.filedLabel}
              </dt>
              <dd className="mt-2 font-heading text-[1.2rem] font-bold text-foreground-950 md:text-[1.35rem]">
                <time dateTime={patentFilingRecord.filedOn}>{e.filing.filed}</time>
              </dd>
            </div>
            <div className="bg-background-50 p-6">
              <dt className="label-mono text-foreground-500">
                {e.filing.statusLabel}
              </dt>
              <dd className="mt-2 font-heading text-[1.2rem] font-bold text-foreground-950 md:text-[1.35rem]">
                {e.filing.status}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="border-b border-foreground-950/10">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-mono text-primary-600">{e.list.eyebrow}</p>
              <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.3rem]">
                {e.list.title}
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-foreground-600 md:text-[15px]">
              {e.list.lead}
            </p>
          </div>
          <div className="mt-8">
            <PatentAccordion />
          </div>
        </div>
      </section>
      <section className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <p className="label-mono text-primary-600">{e.protection.eyebrow}</p>
          <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.3rem]">
            {e.protection.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.95] text-foreground-600">
            {e.protection.lead}
          </p>
          <div className="mt-9 grid gap-px bg-foreground-950/10 md:grid-cols-3">
            {e.protection.items.map((e, t) => (
              <div key={e.title} className="bg-background-100 p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-foreground-950/20 text-foreground-800">
                    <i
                      className={`${e.icon} text-xl leading-none`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-label text-[12px] text-foreground-400">
                    0{t + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-bold text-foreground-950 md:text-lg">
                  {e.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.95] text-foreground-600 md:text-[15px]">
                  {e.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-8 md:py-14">
          <div className="flex gap-4 border-l-2 border-primary-500 bg-background-100 px-5 py-4">
            <i
              className="ri-information-line mt-0.5 shrink-0 text-lg leading-none text-primary-600"
              aria-hidden="true"
            />
            <div>
              <p className="text-[15px] leading-[1.95] text-foreground-700 md:text-[15px]">
                {e.note}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-foreground-500">
                {e.noteExtra}
              </p>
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

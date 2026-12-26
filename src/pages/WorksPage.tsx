import { Fragment } from "react";
import { useContent } from "../i18n";
import { AlgorithmSection } from "../components/works/AlgorithmSection";
import { ContactBand } from "../components/ContactBand";
import { HardwareSection } from "../components/works/HardwareSection";
import { PageHeader } from "../components/PageHeader";
import { WorkArticle } from "../components/works/WorkArticle";

export function WorksPage() {
  let e = useContent().worksPage,
    t = e.works.filter((e) => e.kind === `software`),
    n = e.works.find((e) => e.kind === `algorithm`);
  return (
    <Fragment>
      <PageHeader
        eyebrow={e.header.eyebrow}
        index={e.header.index}
        title={e.header.title}
        description={e.header.description}
        meta={e.header.meta}
      />
      <section className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono mr-1 text-foreground-500">
              {e.jump.software}
            </span>
            {t.map((e) => (
              <a
                key={e.id}
                href={`#${e.id}`}
                className="cursor-pointer border border-foreground-950/20 bg-background-50 px-3 py-1.5 text-[14px] text-foreground-700 transition-colors hover:border-foreground-950/40 hover:text-foreground-950"
              >
                <span className="mr-1.5 font-label text-[11px] text-primary-600">
                  {e.index}
                </span>
                {e.name}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono mr-1 text-foreground-500">
              {e.jump.core}
            </span>
            <a
              href="#breathfocus"
              className="cursor-pointer border border-primary-500/50 bg-primary-50 px-3 py-1.5 text-[14px] text-primary-800 transition-colors hover:border-primary-500"
            >
              <span className="mr-1.5 font-label text-[11px] text-primary-600">
                A
              </span>
              BreathFocus
            </a>
            <a
              href="#hardware"
              className="cursor-pointer border border-foreground-950/20 bg-background-50 px-3 py-1.5 text-[14px] text-foreground-700 transition-colors hover:border-foreground-950/40 hover:text-foreground-950"
            >
              <span className="mr-1.5 font-label text-[11px] text-primary-600">
                {e.jump.hardwareLabel}
              </span>
              {e.jump.hardware}
            </a>
          </div>
        </div>
      </section>
      <section className="border-b border-foreground-950/10">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-9 md:px-8 md:py-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
            <div className="flex items-baseline gap-3">
              <span className="font-label text-[14px] tracking-[0.2em] text-primary-600">
                {e.sectionLabel}
              </span>
              <h2 className="text-[1.35rem] font-bold text-foreground-950 md:text-[1.6rem]">
                {e.sectionTitle}
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-foreground-500">
              {e.sectionLead}
            </p>
          </div>
        </div>
      </section>
      {t.map((e, t) => (
        <WorkArticle key={e.id} work={e} reversed={t % 2 == 1} />
      ))}
      {n && <AlgorithmSection work={n} />}
      <HardwareSection />
      <ContactBand
        title={e.contact.title}
        description={e.contact.description}
      />
    </Fragment>
  );
}

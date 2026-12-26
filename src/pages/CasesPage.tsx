import { Fragment } from "react";
import { useContent } from "../i18n";
import { CaseCard } from "../components/cases/CaseCard";
import { CaseOrigin } from "../components/cases/CaseOrigin";
import { ContactBand } from "../components/ContactBand";
import { PageHeader } from "../components/PageHeader";

export function CasesPage() {
  let e = useContent().casesPage;
  return (
    <Fragment>
      <PageHeader
        eyebrow={e.header.eyebrow}
        index={e.header.index}
        title={e.header.title}
        description={e.header.description}
        meta={e.header.meta}
      />
      <CaseOrigin content={e.origin} />
      <section className="border-b border-foreground-950/10 bg-background-50">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-mono text-primary-600">{e.list.eyebrow}</p>
              <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.3rem]">
                {e.list.title}
              </h2>
            </div>
            <p className="max-w-lg text-[15px] leading-[1.9] text-foreground-500 md:text-[15px]">
              {e.list.lead}
            </p>
          </div>
          <div className="mt-9 grid gap-5 md:mt-11 lg:grid-cols-3">
            {e.cases.map((t) => (
              <CaseCard key={t.id} study={t} openLabel={e.list.openLabel} />
            ))}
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

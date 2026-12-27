import { Link } from "react-router-dom";
import { localizePatentCases, patentClaimTotal } from "../../data/patents";
import { useContent } from "../../i18n";

export function HomePatents() {
  let e = useContent(),
    t = e.home.patents,
    n = localizePatentCases(e.patentsPage.cases),
    r = patentClaimTotal;
  return (
    <section className="relative overflow-hidden bg-foreground-950 text-background-50">
      <div
        className="blueprint-grid-light absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="label-mono text-primary-300">{t.eyebrow}</p>
            <h2 className="mt-4 max-w-lg text-[1.75rem] font-bold leading-snug md:text-[2.5rem] md:leading-[1.28]">
              {t.titleLine1}
              <br className="hidden sm:block" />
              {t.titleLine2}
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.95] text-background-50/70 md:text-[17px]">
              {t.lead}
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div>
                <p className="font-heading text-[2.4rem] font-bold leading-none text-background-50 md:text-[3rem]">
                  {n.length}
                  <span className="ml-1 text-[15px] font-normal text-background-50/50">
                    {t.casesUnit}
                  </span>
                </p>
                <p className="label-mono mt-2 text-background-50/50">
                  {t.casesLabel}
                </p>
              </div>
              <span
                className="h-10 w-px bg-background-50/20"
                aria-hidden="true"
              />
              <div>
                <p className="font-heading text-[2.4rem] font-bold leading-none text-primary-300 md:text-[3rem]">
                  {r}
                  <span className="ml-1 text-[15px] font-normal text-background-50/50">
                    {t.claimsUnit}
                  </span>
                </p>
                <p className="label-mono mt-2 text-background-50/50">
                  {t.claimsLabel}
                </p>
              </div>
            </div>
            <Link
              to="/patents"
              className="mt-9 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border border-background-50/25 px-5 py-3 text-[15px] text-background-50 transition-colors hover:border-background-50 hover:bg-background-50 hover:text-foreground-950"
            >
              {t.cta}
              <i
                className="ri-arrow-right-line text-base leading-none"
                aria-hidden="true"
              />
            </Link>
          </div>
          <ul className="divide-y divide-background-50/15 border-y border-background-50/15">
            {n.map((e) => (
              <li
                key={e.id}
                className="group flex items-start gap-4 py-5 md:gap-6"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-background-50/25 font-label text-[14px] text-primary-300">
                  {e.code}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[16px] font-medium text-background-50 md:text-[17px]">
                      {e.title}
                    </h3>
                    <span className="font-label text-[12px] text-background-50/50">
                      {e.claims} {t.claimsWord}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-background-50/60">
                    {e.focus}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import type { CaseLabels, CaseStudy } from "../../contentTypes";

export function CaseProcess({
  study: e,
  labels: t,
}: {
  study: CaseStudy;
  labels: CaseLabels;
}) {
  return (
    <section className="border-b border-foreground-950/10 bg-background-100">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="label-mono text-primary-600">{t.processEyebrow}</p>
            <h2 className="mt-3 text-[1.6rem] font-bold leading-snug text-foreground-950 md:text-[2.1rem]">
              {t.processTitle}
            </h2>
          </div>
          <p className="text-[15px] leading-[1.95] text-foreground-600 lg:pt-8 md:text-[16px]">
            {t.processLead}
          </p>
        </div>
        <ol className="mt-10 divide-y divide-foreground-950/10 border-y border-foreground-950/15 md:mt-12">
          {e.steps.map((e) => (
            <li
              key={e.step}
              className="grid gap-3 py-6 md:grid-cols-[80px_1fr] md:gap-6 md:py-7"
            >
              <div className="flex items-baseline gap-3 md:block">
                <span className="font-heading text-[1.6rem] font-bold leading-none text-primary-600 md:text-[1.9rem]">
                  {e.step}
                </span>
                <span
                  className="mt-3 hidden h-px w-8 bg-primary-300 md:block"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-bold leading-snug text-foreground-950 md:text-[17px]">
                  {e.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-[1.95] text-foreground-600 md:text-[15px]">
                  {e.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
